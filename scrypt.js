const container = document.querySelector("#container");
console.log (container.id);


const blocksInLine = 16;
let totalBlocks = blocksInLine ** 2;
let blockSize = (800/blocksInLine);

function putBlocks(total,inLine) {
    if (inLine>100) {
        alert("Please input a number lower then 100");
        return;
    }
    let n =1;
    while (n<=total) {
    const block = document.createElement ("div");
    block.classList.add ("block")
    block.style.width = `${blockSize}px`;
    block.style.height = `${blockSize}px`;
    container.appendChild(block);
        // Hover effect -------------------------
        block.addEventListener('mouseenter', function(){
        block.classList.add ("block-hover")
        });
        block.addEventListener('mouseleave', function(){
        block.classList.remove ("block-hover")
        });
    n+=1;
    }
}
putBlocks(totalBlocks,blocksInLine);

    // Button --------------------------

    const topFlexBox = document.createElement("div");
    topFlexBox.classList.add("topFlexBox");
    document.body.prepend (topFlexBox);
    
    const button = document.createElement("button");
    button.classList.add ("button");
    button.textContent = ("Set number of blocks")
    topFlexBox.appendChild (button);

    button.addEventListener("click", function() {
        let manualNumber = prompt("Input number of desired blocks in line");
        container.replaceChildren();
        totalBlocks = manualNumber ** 2;
        blockSize = (800/manualNumber);
        putBlocks(totalBlocks,manualNumber);
    });