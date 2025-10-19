import Quill from 'quill/dist/quill.js';

var Inline = Quill.import('blots/inline');

class SpoilerBlot extends Inline { }
    SpoilerBlot.blotName = 'spoiler';
    SpoilerBlot.tagName = 'spoiler';
Quill.register(SpoilerBlot);



// WEBPACK FOOTER //
// ./js/blots/spoiler.js