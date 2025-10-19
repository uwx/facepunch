
var mentions = {};

mentions.CurrentAge = 0;

mentions.onTextChange = function( source, qc, delta )
{
    if ( source != "user" ) return;
    if ( delta.ops.length != 2 ) return;

    var selection = qc.quill.getSelection();
    if ( !selection ) return;

    var text = qc.quill.getText( selection.index - 16, 16 );
    if ( !text ) return;

    // Find 'at'
    var atPos = text.indexOf( '@' );
    if ( atPos < 0 ) return;

    var startPos = selection.index - text.length + atPos;

    var textAfterAt = text.substring( atPos + 1 );
    if ( textAfterAt.length < 1 ) return;

    mentions.CurrentAge++;
    var age = mentions.CurrentAge;

    fetch( "/util/user/?partial=" + encodeURI( textAfterAt ), { method: "GET", credentials: "same-origin" } )
    .then( result => 
    {
        if ( age < mentions.CurrentAge )
            return;

        result.json().then( j =>
        {
            var autoComplete = j.map( (x) => { return { Text: x.Username, Icon: x.Avatar, Pos: startPos, Length: textAfterAt.length + 1, InsertEmbed: { Value: 'mention', Data: { userid: x.UserHash, username: x.Username  } } } } )
            qc.SetAutoComplete( autoComplete, startPos );
            console.log( autoComplete );
        });
    })
}

export default mentions;


// WEBPACK FOOTER //
// ./js/quill/mentions.js