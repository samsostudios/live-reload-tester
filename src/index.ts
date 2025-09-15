window.Webflow ||= [];
window.Webflow.push(() => {
  console.log('/// mainJS ///');

  const color = document.querySelector('.color') as HTMLElement;
  const text = document.querySelector('.text') as HTMLElement;

  color.style.backgroundColor = 'pink';
  text.innerHTML = 'Hello World';
});
