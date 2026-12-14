var html = document.documentElement;
var body = document.body;
var timeout;
var st = 0;

cover();
floatImages();
callouts(); // before pagination(), so an error there can't stop it
pagination(false);

window.addEventListener('scroll', function () {
    'use strict';
    if (body.classList.contains('home-template') && body.classList.contains('with-full-cover') && !document.querySelector('.cover').classList.contains('half')) {
        if (timeout) {
            window.cancelAnimationFrame(timeout);
        }
        timeout = window.requestAnimationFrame(portalButton);
    }
});

if (document.querySelector('.cover') && document.querySelector('.cover').classList.contains('half')) {
    body.classList.add('portal-visible');
}

function portalButton() {
    'use strict';
    st = window.scrollY;

    if (st > 300) {
        body.classList.add('portal-visible');
    } else {
        body.classList.remove('portal-visible');
    }
}

function cover() {
    'use strict';
    var cover = document.querySelector('.cover');
    if (!cover) return;

    imagesLoaded(cover, function () {
        cover.classList.remove('image-loading');
    });

    document.querySelector('.cover-arrow').addEventListener('click', function () {
        var element = cover.nextElementSibling;
        element.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
}

/* Callout cards: let post text wrap around them on wider screens, and tilt
 * each line of text a little differently so it reads as handwritten. */
function callouts() {
    'use strict';
    var cards = document.querySelectorAll('.gh-content .kg-callout-card');
    if (!cards.length) return;

    var ANGLES = [-2.6, -2.1, -2.9, -2.3, -2.7]; // degrees, one per line (kept between -2 and -3)
    var INDENTS = [0, 1.1, 0.15, 1.6, 0.5]; // em, one per line
    var FLOWS = ['P', 'UL', 'OL'];

    Array.prototype.forEach.call(cards, function (card) {
        // Group the callout with the paragraphs that follow it
        var next = card.nextElementSibling;
        if (card.parentElement.classList.contains('gh-content') && next && FLOWS.indexOf(next.tagName) !== -1) {
            var flow = document.createElement('div');
            flow.className = 'callout-flow';
            card.parentElement.insertBefore(flow, card);
            flow.appendChild(card);
            while (flow.nextElementSibling && FLOWS.indexOf(flow.nextElementSibling.tagName) !== -1) {
                flow.appendChild(flow.nextElementSibling);
            }
        }

        var text = card.querySelector('.kg-callout-text');
        if (text) wrapWords(text);
    });

    function wrapWords(el) {
        var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
        var nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);

        nodes.forEach(function (node) {
            var parts = node.nodeValue.split(/(\s+)/);
            var frag = document.createDocumentFragment();
            parts.forEach(function (part) {
                if (!part) return;
                if (/^\s+$/.test(part)) {
                    frag.appendChild(document.createTextNode(part));
                } else {
                    var span = document.createElement('span');
                    span.className = 'callout-word';
                    span.textContent = part;
                    frag.appendChild(span);
                }
            });
            node.parentNode.replaceChild(frag, node);
        });
    }

    function layout() {
        Array.prototype.forEach.call(document.querySelectorAll('.gh-content .kg-callout-text'), function (text, cardIndex) {
            var words = text.querySelectorAll('.callout-word');
            Array.prototype.forEach.call(words, function (word) {
                word.style.transform = '';
                word.style.transformOrigin = '';
            });
            text.classList.add('is-handwritten');

            // Sort words into lines by their vertical position
            var lines = [];
            var lastTop = null;
            Array.prototype.forEach.call(words, function (word) {
                var top = word.offsetTop;
                if (lastTop === null || Math.abs(top - lastTop) > word.offsetHeight / 2) {
                    lines.push([]);
                    lastTop = top;
                }
                lines[lines.length - 1].push(word);
            });

            // Rotate each line as one piece around its first word
            lines.forEach(function (line, i) {
                var n = i + cardIndex;
                var angle = ANGLES[n % ANGLES.length];
                var indent = i === 0 ? 0 : INDENTS[n % INDENTS.length];
                var startX = line[0].offsetLeft;
                line.forEach(function (word) {
                    word.style.transformOrigin = (startX - word.offsetLeft) + 'px 60%';
                    word.style.transform = 'translateX(' + indent + 'em) rotate(' + angle + 'deg)';
                });
            });

            // Tilting raises the right end of each line, so the text no longer
            // sits in the middle of the box. Measure where the tilted words
            // actually are and move padding from one side to the other so the
            // space above and below them is equal.
            var card = text.closest('.kg-callout-card');
            if (!card || !words.length) return;
            card.style.paddingTop = '';
            card.style.paddingBottom = '';
            var box = card.getBoundingClientRect();
            var top = Infinity;
            var bottom = -Infinity;
            Array.prototype.forEach.call(words, function (word) {
                var rect = word.getBoundingClientRect();
                top = Math.min(top, rect.top);
                bottom = Math.max(bottom, rect.bottom);
            });
            var shift = ((top - box.top) - (box.bottom - bottom)) / 2;
            var style = window.getComputedStyle(card);
            card.style.paddingTop = (parseFloat(style.paddingTop) - shift) + 'px';
            card.style.paddingBottom = (parseFloat(style.paddingBottom) + shift) + 'px';
        });
    }

    var lastWidth = window.innerWidth;
    var resizeTimer;
    window.addEventListener('resize', function () {
        if (window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(layout, 150);
    });

    layout();
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(layout);
    }
}

/* Floating images in posts. An "Image left" / "Image right" snippet (an
 * HTML card containing <div class="float-image-marker" data-float="left">)
 * placed directly above an image card floats that image to one side, and
 * the paragraphs after it wrap around it on wider screens. On phones the
 * image stays full width. Wide and full-width images aren't floated. */
function floatImages() {
    'use strict';
    var markers = document.querySelectorAll('.gh-content .float-image-marker');
    if (!markers.length) return;

    var FLOWS = ['P', 'UL', 'OL', 'BLOCKQUOTE'];

    Array.prototype.forEach.call(markers, function (marker) {
        var side = marker.getAttribute('data-float') === 'right' ? 'right' : 'left';
        var image = marker.nextElementSibling;
        var parent = marker.parentElement;
        marker.parentElement.removeChild(marker);

        if (!image || !image.classList.contains('kg-image-card')) return;
        if (image.classList.contains('kg-width-wide') || image.classList.contains('kg-width-full')) return;
        if (!image.nextElementSibling || FLOWS.indexOf(image.nextElementSibling.tagName) === -1) return;

        var flow = document.createElement('div');
        flow.className = 'image-flow image-flow-' + side;
        parent.insertBefore(flow, image);
        flow.appendChild(image);
        while (flow.nextElementSibling && FLOWS.indexOf(flow.nextElementSibling.tagName) !== -1) {
            flow.appendChild(flow.nextElementSibling);
        }
    });
}
