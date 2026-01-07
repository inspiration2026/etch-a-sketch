const container = document.querySelector("#container");
console.log (container.id);


const blocksInLine = 16;
let totalBlocks = blocksInLine ** 2;
let blockSize = (800/blocksInLine);

function putBlocks(total) {
    let n =1;
    while (n<=total) {
    const block = document.createElement ("div");
    block.classList.add ("block")
    block.style.width = `${blockSize}px`;
    block.style.height = `${blockSize}px`;
    container.appendChild(block);

    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    let opacity = 0.1;

        // Hover effect -------------------------
        block.addEventListener('mouseenter', function(){
        block.classList.add ("block-hover");
        block.style.backgroundColor = (`rgb(${r},${g},${b})`);
        block.style.border = ("none");
        });
        block.addEventListener('mouseleave', function(){
        block.classList.remove ("block-hover");
        block.style.opacity = (`${opacity}`);
        opacity += 0.1;
        if (opacity>1){block.style.opacity = ("1")};
        console.log (opacity);
        });
    n+=1;
    }
}
putBlocks(totalBlocks);

    // Button --------------------------

    const topFlexBox = document.createElement("div");
    topFlexBox.classList.add("topFlexBox");
    document.body.prepend (topFlexBox);
    
    const button = document.createElement("button");
    button.classList.add ("button");
    button.textContent = ("Set number of blocks")
    topFlexBox.appendChild (button);

    button.addEventListener("click", function() {
        let manualNumber = prompt("Input number of desired blocks in line (1-100)");
        if (manualNumber === null) {return;}
        manualNumber = Number(manualNumber);
        if (isNaN(manualNumber) || !Number.isInteger(manualNumber) || (manualNumber <=0) ||(manualNumber>100)) {
            alert("Please enter a valid number between 1 and 100!");
            return;
        }
        container.replaceChildren();
        totalBlocks = manualNumber ** 2;
        blockSize = (800/manualNumber);
        putBlocks(totalBlocks);
    });