export const pocketGuide = {
 id:'pocket', title:'Solve the 2×2 cube', subtitle:'Eight corners. Three stages.',
 intro:'Follow this guide with your physical cube. Each sequence has diagrams and a player you can step through at your own pace.',
 notation:'U top · D bottom · R right · L left · F front · B back. Each turn is 90° clockwise when viewed straight at that face. An apostrophe means anticlockwise; 2 means 180°. Corners determine the colour scheme because a 2×2 has no centres.',
 sources:[['Ruwix · 2×2 method','https://ruwix.com/twisty-puzzles/2x2x2-rubiks-cube-pocket/'],['SpeedCubeShop · first layer','https://speedcubeshop.com/pages/how-to-solve-the-2x2-rubiks-cube-beginner-friendly']],
 steps:[
 {id:'first',title:'Build a complete first layer',hold:'Choose a white corner and keep white down. Work in the front-right slot.',
 body:'Use the other two colours to choose each corner’s destination. Turn U to place it above that slot, then repeat the insertion. If a white corner is trapped below, put it at front-right and use the same sequence to release it before reinserting.',
 check:'Four white stickers below, with matching pairs on every side.',
 algorithms:[{id:'insert',label:'Insert a first-layer corner',moves:"R U R' U'",note:'Repeat complete four-move sets until white faces down. Reposition the whole cube before working on another slot.'}]},
 {id:'position',title:'Put the top corners in their places',hold:'White stays down. A correctly placed corner has the right three colours, even when twisted.',
 body:'Turn U to find the best match. If all four corners are placed, continue. Otherwise choose the matching case below. Inspect positions after each full sequence.',
 check:'Every top corner belongs above the matching bottom-layer colours; yellow may still face sideways.',
 algorithms:[
 {id:'cycle',label:'One correct corner · cycle the other three',moves:"U R U' L' U R' U' L",note:'Keep the correct corner at top-front-right. Apply once or twice to place the remaining three.'},
 {id:'adjacent',label:'Swap two neighbouring corners',moves:"L F' L' D' L' D F",note:'Hold the two corners needing a swap at top-front-left and top-front-right. This places them; twisting is handled next.'},
 {id:'diagonal',label:'Swap two diagonal corners',moves:"F L F L' D' L' D",note:'Hold the swap at top-front-right and top-back-left. This places them; twisting is handled next.'}
 ]},
 {id:'orient',title:'Turn yellow upward',hold:'Keep one fixed grip, white down. Work on the top-front-right corner.',
 body:'Repeat the four moves until yellow faces up. Always finish all four. Turn only U to bring another unsolved corner to that spot, then repeat. The bottom may look scrambled during this stage; continue through all corners without changing your grip.',
 check:'After the final corner, align U. All six faces are solid colours.',
 algorithms:[{id:'twist',label:'Twist one corner',moves:"R' D' R D",note:'Usually two or four complete sets for one corner. Use U between corners; do not turn the whole cube.'}]}
 ]
};
export const pyraminxGuide = {
 id:'pyraminx',title:'Solve the Pyraminx',subtitle:'The pyramid puzzle, one layer at a time.',
 intro:'For the standard Pyraminx with four independently turning tips. Follow the stages with your physical puzzle; the diagrams identify the turning corner.',
 notation:'Hold a triangular face toward you: U is the upper vertex, L lower-left, R lower-right, B the hidden rear vertex. Capital letters turn the whole corner layer by 120°, including its tip. Lowercase letters turn only the small tip. Clockwise is viewed from that vertex toward the centre; an apostrophe reverses it. These are 120° turns, not cube quarter turns.',
 sources:[['Speedcubing.org · Pyraminx method and case pictures','https://speedcubing.org/pages/pyraminx-written-tutorial'],['Ruwix · Pyraminx notation','https://ruwix.com/twisty-puzzles/pyraminx-triangle-rubiks-cube/']],
 steps:[
 {id:'tips',title:'Match the four tips',hold:'Start with any face toward you. Rotate the whole puzzle to inspect each tip.',
 body:'Turn each small tip to match the three colours directly beneath it. Tips move independently.',
 check:'Each tip continues the colours of its larger corner section.',
 algorithms:[{id:'tip',label:'Practise a tip turn',moves:"u u'",note:'This pair turns the upper tip and returns it. For solving, stop after the turn that matches its colours.'}]},
 {id:'centres',title:'Set up the colour framework',hold:'Choose yellow for the bottom face, opposite the upper vertex U.',
 body:'Turn the three larger lower corner sections until their yellow stickers share the bottom face. Turn U until the other centre colours agree on each side.',
 check:'The three centre stickers on each face match.',
 algorithms:[]},
 {id:'edges',title:'Finish the first layer',hold:'Yellow down. Keep the target yellow edge above its matching lower slot.',
 body:'Choose the insertion that matches the edge’s side. If an edge is trapped or flipped below, use an insertion to release it, then set it up again.',
 check:'Yellow is complete, and the adjoining lower side colours match.',
 algorithms:[
 {id:'right',label:'Right insertion',moves:"R' L R L'",note:'Use when the prepared edge is on the right. Match both colours to the destination before starting.'},
 {id:'left',label:'Left insertion',moves:"L R' L' R",note:'Use when the prepared edge is on the left. Keep yellow below.'}
 ]},
 {id:'last',title:'Finish the last three edges',hold:'Keep the solved face below. The unsolved edges surround U.',
 body:'If the three edges need cycling, use the cycle sequence and inspect; apply it a second time if needed. Once positions match, use the flip sequence if two edges remain reversed.',
 check:'All four faces are uniform. Check the tips again.',
 algorithms:[
 {id:'cycle',label:'Cycle the three upper edges',moves:"R U R' U R U R'",note:'Preserves the solved base. Once or twice cycles the edges into their destinations; two may still need flipping.'},
 {id:'flip',label:'Flip two upper edges',moves:"R' L R L' U L' U' L",note:'Keep the correctly oriented upper edge at the back (U–B). The two flipped edges must be at front-left (U–L) and front-right (U–R).'}
 ]}
 ]
};
