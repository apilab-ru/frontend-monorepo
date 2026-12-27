// Run in the browser console on a lyrics page, for example:
// https://www.amalgama-lab.com/songs/p/palaye_royale/lonely.html
// The song JSON for assets/songs/songs.json is copied to the clipboard.

const res = { name: '', artist: '', id: new Date().getTime(), original: [], translate: [] };
let flag = true;

document.querySelectorAll('.string_container').forEach((item) => {
  const translate = item.querySelector('.translate').textContent.trim();

  if (!flag || translate.includes('(перевод')) {
    flag = false;

    return;
  }

  res.original.push(item.querySelector('.original').textContent.trim());
  res.translate.push(translate);
});

const title = document.querySelector('.original').textContent
  .replace(')', '')
  .replace('*', '')
  .replace('оригинал', '')
  .split('(');

res.name = title[0].trim();
res.artist = title[1].trim();

copy(JSON.stringify(res));
