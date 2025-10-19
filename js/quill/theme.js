import Quill from 'quill/dist/quill.js';

var icons = Quill.import('ui/icons');

icons['clean'] = '<i class="mdi mdi-format-clear" aria-hidden="true"></i>';
icons['bold'] = '<i class="mdi mdi-format-bold" aria-hidden="true"></i>';
icons['italic'] = '<i class="mdi mdi-format-italic" aria-hidden="true"></i>';
icons['underline'] = '<i class="mdi mdi-format-underline" aria-hidden="true"></i>';
icons['strike'] = '<i class="mdi mdi-format-strikethrough" aria-hidden="true"></i>';
icons['link'] = '<i class="mdi mdi-link-variant" aria-hidden="true"></i>';
icons['code-block'] = '<i class="mdi mdi-code-braces" aria-hidden="true"></i>';
icons['spoiler'] = '<i class="mdi mdi-eye-off" aria-hidden="true"></i>';
icons['blockquote'] = '<i class="mdi mdi-format-quote-close" aria-hidden="true"></i>';
icons['list'] =
{
    ordered: '<i class="mdi mdi-format-list-numbers" aria-hidden="true"></i>',
    bullet: '<i class="mdi mdi-format-list-bulleted" aria-hidden="true"></i>',
    check: '<i class="mdi mdi-format-list-checks" aria-hidden="true"></i>',
}

icons['header'] =
{
    1: '<i class="mdi mdi-format-header-1" aria-hidden="true"></i>',
    2: '<i class="mdi mdi-format-header-2" aria-hidden="true"></i>',
    3: '<i class="mdi mdi-format-header-3" aria-hidden="true"></i>',
    4: '<i class="mdi mdi-format-header-4" aria-hidden="true"></i>',
}

icons['indent'] =
{
    "+1": '<i class="mdi mdi-format-indent-increase" aria-hidden="true"></i>',
    "-1": '<i class="mdi mdi-format-indent-decrease" aria-hidden="true"></i>',
}

icons['align'] =
{
    "": '<i class="mdi mdi-format-align-left" aria-hidden="true"></i>',
    "right": '<i class="mdi mdi-format-align-right" aria-hidden="true"></i>',
    "center": '<i class="mdi mdi-format-align-center" aria-hidden="true"></i>',
    "justify": '<i class="mdi mdi-format-align-justify" aria-hidden="true"></i>',
}




// WEBPACK FOOTER //
// ./js/quill/theme.js