
var emotes = {};

emotes.onTextChange = function( source, quill, delta )
{
    if ( source != "user" ) return;
    if ( delta.ops.length != 2 ) return;
 //   if ( !delta[0].retain ) return;
  //  if ( !delta[1].insert ) return;

    var selection = quill.getSelection();
    if ( !selection ) return;

    var text = quill.getText( selection.index - 16, 16 );
    if ( !text ) return;

    for ( var e in window.emotes )
    {
        if ( text.endsWith( window.emotes[e].Code ) )
        {
            var l = window.emotes[e].Code.length;
            var p = text.length - l;
            var c = p <= 0 ? ' ' : text[p-1];

            if ( c == '\n' || c == " " )
            {
                emotes.DoReplace( quill, selection.index, window.emotes[e] );
            }
        }
    }
}

emotes.DoReplace = function( quill, index, emote )
{
    var start = index - emote.Code.length;
    var length = emote.Code.length;

    quill.history.cutoff();

    quill.deleteText( start, length );
    quill.insertEmbed( start, "emote", emote.EmoteId );
    quill.insertText( start + 1, " " );
    quill.setSelection( start + 2, 0 );

    quill.history.cutoff();
}

export default emotes;


// WEBPACK FOOTER //
// ./js/quill/emotes.js