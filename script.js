let board=Array(9).fill('');
let player='X';
let active=true;
let aiMode=false;
let stats={X:0,O:0,D:0};

const boardDiv=document.getElementById('board');
const status=document.getElementById('status');

function createBoard(){
boardDiv.innerHTML='';
board.forEach((_,i)=>{
const c=document.createElement('div');
c.className='cell';
c.onclick=()=>move(i);
boardDiv.appendChild(c);
});
}

function move(i){
if(!active||board[i])return;
board[i]=player;
render();

if(win()){
stats[player]++;
updateStats();
status.textContent=player+' wins';
active=false;
return;
}

if(board.every(x=>x)){
stats.D++;
updateStats();
status.textContent='Draw';
active=false;
return;
}

player=player==='X'?'O':'X';
status.textContent='Player '+player+' Turn';

if(aiMode&&player==='O')setTimeout(aiMove,300);
}

function aiMove(){
let empty=board.map((v,i)=>v===''?i:null).filter(v=>v!==null);
let r=empty[Math.floor(Math.random()*empty.length)];
move(r);
}

function render(){
[...boardDiv.children].forEach((c,i)=>c.textContent=board[i]);
}

const combos=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function win(){
for(let c of combos){
let[a,b,d]=c;
if(board[a]&&board[a]===board[b]&&board[a]===board[d]){
c.forEach(i=>boardDiv.children[i].classList.add('win'));
return true;
}
}
return false;
}

function rematch(){
board=Array(9).fill('');
player='X';
active=true;
status.textContent='Player X Turn';
createBoard();
}

function reset(){
stats={X:0,O:0,D:0};
updateStats();
rematch();
}

function updateStats(){
document.getElementById('x').textContent=stats.X;
document.getElementById('o').textContent=stats.O;
document.getElementById('d').textContent=stats.D;
}

document.getElementById('two').onclick=()=>{aiMode=false;reset();}
document.getElementById('ai').onclick=()=>{aiMode=true;reset();}
document.getElementById('rematch').onclick=rematch;
document.getElementById('reset').onclick=reset;

createBoard();
updateStats();
