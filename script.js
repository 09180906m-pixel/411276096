document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 加入美人魚台詞
console.log("💖 閃亮的粉紅珍珠音調，要不要來首安可曲？");
console.log("🌊 專業地政知識與夢幻海洋的結合載入完成！");