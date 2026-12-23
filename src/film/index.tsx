import {Composition, registerRoot} from 'remotion';
import {FirstLight, study} from './FirstLight';

registerRoot(() => <Composition id="FirstLight" component={FirstLight} {...study} defaultProps={{}} />);
