import {Composition, registerRoot} from 'remotion';
import {PointOfLight, proof} from './Proof';

registerRoot(() => <Composition id="PointOfLight" component={PointOfLight} {...proof} defaultProps={{}} />);
