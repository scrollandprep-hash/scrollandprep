/* Live preview for the dashboard: shows each post the way it looks on the site,
   first as its homepage card, then as the full article page. */
(function () {
  if (!window.CMS || !window.h) return;
  var h = window.h;

  var SECTIONS = { daily: 'Daily Scroll', prelims: 'Prelims Pointers', mains: 'Mains Angle', visuals: 'Visual Notes' };
  var VARIANTS = [['#f6f4f0', '#141414', '#a3150f'], ['#141414', '#ffffff', '#a3150f'], ['#a3150f', '#ffffff', '#ffffff']];

  function fmt(d) {
    if (!d) return '';
    var dt = new Date(d);
    if (isNaN(dt)) return '';
    return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function variantFor(key) {
    var x = 0;
    for (var i = 0; i < key.length; i++) x = (x * 31 + key.charCodeAt(i)) >>> 0;
    return VARIANTS[x % 3];
  }
  function mark(color) {
    return h('svg', { viewBox: '0 0 14 22', className: 'mk', style: { fill: color } },
      h('path', { d: 'M1 0h12l-3 14H4z' }), h('path', { d: 'M7 16l3.5 2-1 4h-5l-1-4z' }));
  }
  function label(data) {
    var t = data.get('thumb_label');
    if (t) return t;
    var title = data.get('title') || 'New story';
    return title.split(/[:?—-]/)[0].trim().split(' ').slice(0, 3).join(' ');
  }

  function Preview(props) {
    var entry = props.entry;
    var data = entry.get('data');
    var section = data.get('section') || 'daily';
    var title = data.get('title') || '';
    var summary = data.get('summary');
    var paper = data.get('paper');
    var date = fmt(data.get('date'));
    var imgPath = data.get('image');
    var img = imgPath ? props.getAsset(imgPath) : null;
    var imgUrl = img ? img.toString() : '';
    var tall = section === 'visuals';
    var reel = data.get('reel');

    var v = variantFor(entry.get('slug') || title);
    var thumb = h('div', { className: 'thumb' + (tall ? ' tall' : ''), style: { background: v[0], color: v[1] } },
      imgUrl ? h('img', { src: imgUrl, alt: '' }) : [mark(v[2]), h('b', { key: 'b' }, label(data))]);

    var card = section === 'prelims'
      ? h('div', { className: 'row' },
          h('h3', {}, title || 'Your title'),
          summary ? h('p', {}, summary) : null,
          h('time', {}, date))
      : h('div', { className: 'card' + (tall ? ' card-tall' : '') },
          thumb,
          h('div', { className: 'meta' }, h('span', {}, date), paper ? h('span', { className: 'pill' }, paper) : null),
          h('h3', {}, title || 'Your title'),
          !tall && summary ? h('p', {}, summary) : null);

    return h('div', { className: 'sp' },
      h('div', { className: 'note' }, 'On the homepage'),
      h('div', { className: 'card-wrap' }, card),
      h('div', { className: 'note' }, 'Article page'),
      h('article', { className: 'art' },
        h('div', { className: 'meta' },
          h('span', { className: 'pill' }, SECTIONS[section] || ''),
          paper ? h('span', { className: 'pill' }, paper) : null,
          h('span', {}, date)),
        h('h1', {}, title || 'Your title'),
        summary ? h('p', { className: 'lede' }, summary) : null,
        imgUrl ? h('div', { className: 'art-img' }, h('img', { src: imgUrl, alt: '' })) : null,
        h('div', { className: 'prose' }, props.widgetFor('body')),
        reel ? h('div', { className: 'reel-cta' }, h('p', {}, 'Prefer it in 60 seconds? Watch the reel.'), h('span', { className: 'btn' }, 'Watch on Instagram →')) : null));
  }

  function PagePreview(props) {
    var data = props.entry.get('data');
    return h('div', { className: 'sp' },
      h('article', { className: 'art' },
        h('h1', {}, data.get('title') || ''),
        h('div', { className: 'prose' }, props.widgetFor('body'))));
  }

  CMS.registerPreviewStyle('https://fonts.googleapis.com/css2?family=Archivo:wght@600;800;900&family=Hind:wght@400;500;600;700&display=swap');
  CMS.registerPreviewStyle('/admin/preview.css');
  ['daily', 'prelims', 'mains', 'visuals'].forEach(function (c) { CMS.registerPreviewTemplate(c, Preview); });
  CMS.registerPreviewTemplate('pages', PagePreview);
})();
