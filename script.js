
let isHappy = 0
function toggleMood() {
    let btn = document.getElementById("moodBtn");
    let image = document.getElementById("emoji");
    btn.style.backgroundColor = "blue";
    btn.style.color = "white";
    
    
  if (isHappy) {
        image.src = "https://emojiisland.com/cdn/shop/products/Unhappy_Face_Emoji_Icon_ios10_large.png?v=1571606093";
        btn.textContent = "UnHappy";
        isHappy = 0;
      } else {
        image.src = "https://creazilla-store.fra1.digitaloceanspaces.com/cliparts/65532/happy-emoji-clipart-md.png";
        btn.textContent = "Happy";
        isHappy = 1;
      }
    }
