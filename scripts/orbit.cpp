// Offline photographic plate for First Light. RGB24 in/out. See docs/production.md.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <vector>
using namespace std;
struct Color {
    double r,g,b;
    Color operator*(double s) const {return {s*r,s*g,s*b};}
    Color operator+(Color a) const {return {a.r+r,a.g+g,a.b+b};}
};
struct Texture {
    int w,h;
    vector<unsigned char> rgb;
    Texture(int w,int h,const char* file):w(w),h(h),rgb(w*h*3) {
        auto f=fopen(file,"rb");
        if (!f || fread(rgb.data(),1,rgb.size(),f)!=rgb.size()) {
            fprintf(stderr,"Wrong or missing texture: %s\n",file);exit(1);
        }
        fclose(f);
    }
    Color get(int x,int y) const {
        int o=3*((y%h)*w+x%w);
        return {double(rgb[o]),double(rgb[o+1]),double(rgb[o+2])};
    }
    Color sample(double u,double v) const {
        int x=int(u), y=int(v);
        double a=u-x,b=v-y;
        return (get(x,y)*(1-a)+get(x+1,y)*a)*(1-b)+(get(x,y+1)*(1-a)+get(x+1,y+1)*a)*b;
    }
};
double unit(double v) {return clamp(v,0.,1.);}
double smooth(double v) {v=unit(v);return v*v*(3-2*v);}
double sq(double x) {return x*x;}
constexpr int W=1920,H=804;
int main(int argc,char**argv){
    Texture earth(5400,2700,"earth.raw"),stars(1000,872,"stars.raw");
    vector<unsigned char> pixels(W*H*3);
    const int start=argc>1?atoi(argv[1]):0;
    for (int frame=start;frame<(argc>1?start+1:384);frame++){
        const double t=frame/383., travel=1-pow(1-t,2.2);
        const double radius=.367+1.23*pow(1-t,2.7);
        const double cx=1.20+.59*(1-travel),cy=radius+.405-.226*travel;
        const double ax=-.58+.16*t, ay=-sqrt(1-ax*ax);
        const double lift=.22*(t-.54), sx=cx+ax*(radius+lift),sy=cy+ay*(radius+lift);
        const double rise=smooth((lift+.018)/.032), warmth=smooth((lift+.12)/.14);
        for(int j=0;j<H;j++) for(int i=0;i<W;i++){
            const double x=(i+.5)/H,y=(j+.5)/H;
            const double dx=x-cx,dy=y-cy,dist=sqrt(dx*dx+dy*dy),d=dist-radius;
            const double light=unit(.5+.5*(dx*ax+dy*ay)/max(.0001,dist));
            const double lx=x-sx,ly=y-sy,q=sqrt(sq(lx)+sq(ly));
            Color c{1,2,5};
            if(d>=0){
                Color sky=stars.sample(10+380*x+42*t,194+380*y-48*t);
                c=c+sky*((.16+.13*travel)*sq(max({sky.r,sky.g,sky.b})/255.));
            } else {
                const double nx=dx/radius,ny=dy/radius,nz=sqrt(max(0.,1-sq(nx)-sq(ny)));
                // Roll the spin axis into the shot to expose the Mediterranean coast.
                const double a=nx*.87-ny*.493, b=ny*.87+nx*.493;
                const double latitude=asin(clamp(-b*.93-nz*.367,-1.,1.));
                const double longitude=atan2(a,nz*.93-b*.367)+.15+.28*t;
                Color surface=earth.sample(2700+longitude*859.44,1350-latitude*859.44);
                const double sun=unit(.65*(nx*ax+ny*ay)-.655*nz+.15*t);
                const double air=pow(1-nz,3.);
                c=c+Color{surface.r*.87,surface.g,surface.b*1.32}*(.024+.91*sun)
                    +Color{24,81,149}*((.20+.8*light)*air+.39*sun);
            }
            const double rim=.004+.012*radius;
            const double atmosphere=exp(-abs(d)/rim)*(d<0?.71:1.)+.24*exp(-abs(d)/(rim*4));
            c=c+Color{47,141,249}*(atmosphere*(.08+.85*sq(light)))
                +Color{200,234,251}*(exp(-abs(d)/(.0013+.001*radius))*light*light*.72);
            const double dawn=exp(-q*5)*warmth;
            const double halo=exp(-abs(d)/(.007+.014*warmth))*exp(-q*4)*warmth;
            c=c+Color{253,134,52}*(dawn*.97+halo*1.68);
            const double starburst=pow(abs(cos(6*atan2(ly,lx)+.24)),28.);
            const double flare=rise*(.072/(.008+10*q*q)+1.15*starburst*exp(-q*16)
                     +1.83*exp(-abs(ly)*480-abs(lx)*5)+.3*exp(-abs(ly)*47-abs(lx)*2.4));
            c=c+Color{255,192,114}*flare;
            unsigned seed=123456u*frame+i+W*j;
            seed=(seed^(seed>>12))*2654435769u;
            auto encode=[&](double value){
                double v=value>180?255-75*exp(-(value-180)/75):value;
                return (unsigned char)clamp(v+double(seed>>24)/122.-.54,0.,255.);
            };
            int k=3*(j*W+i);
            pixels[k]=encode(c.r);pixels[k+1]=encode(c.g);pixels[k+2]=encode(c.b);
        }
        fwrite(pixels.data(),1,pixels.size(),stdout);
    }
}
