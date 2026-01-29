let sbox = document.querySelectorAll(".box");
let num = Math.floor(Math.random() * 9);
let message = document.querySelector(".message");
let score = 0;
let btn = document.querySelector(".button");

console.log(num);

sbox.forEach(box => {
    box.addEventListener("click", (box) => {
        if (box.currentTarget.id == num) {
            checkbomb(box);
        }

        else {
            checkbomb(box);
            let img = document.createElement("img");
            img.src = "win.jpg";
            box.currentTarget.appendChild(img)
            score += 1
            message.innerText = `Your Score : ${score}`;
        }
    })
})

function checkbomb(box) {
    console.log(box.srcElement.id);
    if (box.srcElement.id == num) {
        // score = 0;
        message.innerText = `Bomb - Your score : ${score}`;
        blast();
    }
}
const blast = () => {
    sbox.forEach((box) => {
        if (box.childElementCount == 1) {

            box.innerHTML = '<img src="bomb.jpeg">';

        } else {
            let img = document.createElement("img");
            img.src = "bomb.jpeg";
            box.append(img);
        }
    })

}
btn.addEventListener("click", () => {
    score = 0;
    message.innerText = `Your score : ${score}`;
    num = Math.floor(Math.random() * 9);

console.log(num);
    sbox.forEach((box) => {
        // console.dir(box);
        let imgs = box.querySelectorAll("img");
        imgs.forEach(img => img.remove());
    })
})
