import {Cube,validate} from './model.js';
let ready=false;
self.onmessage=({data})=>{try {const cube=validate(data);if(!ready){Cube.initSolver();ready=true;}const solution=cube.isSolved()?'':cube.solve();const check=cube.clone().move(solution);if(!check.isSolved())throw Error('Could not verify solution.');self.postMessage({solution});}catch(e){self.postMessage({error:e.message});}};
