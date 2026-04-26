const video = document.getElementById('mainVideo');
const listItems = document.querySelectorAll('#videoList li');

listItems.forEach(item => {
  item.addEventListener('click', () => {
    // Cập nhật video
    video.src = item.dataset.src;
    video.play();

    // Cập nhật trạng thái active
    listItems.forEach(li => li.classList.remove('active'));
    item.classList.add('active');
  });
});
