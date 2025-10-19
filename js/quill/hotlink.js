
var hotlink = {};

var search = /([^(?! )]*[\.|:][^.(?! )]{3,512}\.[^.(?! )]{2,500})[ |\n]$/

hotlink.onTextChange = function( source, quill, delta )
{
    if ( source != "user" ) return;

    var selection = quill.getSelection();
    if ( !selection ) return;

    var text = quill.getText( selection.index - 512, 512 );
    if ( !text ) return;

    var lastc = text[ text.length-1 ];
    if ( lastc != "\n" && lastc != " " ) return;

    var found = text.replace( /\n/g, " " ).match( search );
    if ( !found ) return;

    var link = found[1];

    if ( !link.includes( "://" ) )
        link = "http://" + link;

    if ( !link.startsWith( "http://" ) && !link.startsWith( "https://" ))
        return;

    quill.setSelection( selection.index - 1 - found[1].length, found[1].length );
    quill.format( "link", link );
    quill.setSelection( selection.index, 0 );
}

hotlink.OnPaste = function( quill, node, delta )
{
    if ( !hotlink.IsLink( node.data ) )
    {
        return new Delta().insert( node.data );
    }

    if ( hotlink.IsHotlink( node.data ) )
    {          
      return new Delta().insert( { "hotlink" : { "url": node.data } } );
    }

    fetch( "/util/urldetail/?url=" + encodeURI( node.data ), { method: "POST", credentials: "same-origin" } )
    .then( result => 
    {
        var pos = quill.getSelection()
        var tryMatch = quill.getText( pos.index - node.data.length, node.data.length );

        if ( tryMatch != node.data )
            return;

        result.json().then( j =>
        {
            console.log( j );

            if ( j.Type.startsWith( "image/" ) )
            {
                quill.history.cutoff();
                
                quill.deleteText( pos.index - node.data.length, node.data.length, "user" );
                quill.insertEmbed( pos.index - node.data.length, "hotlink", { "url": j.Url, "force": "image" }, "user" );
                quill.setSelection( pos.index - node.data.length + 1 );
                return;
            }

            if ( !j.Title )
                return;

            var oldSelection = quill.getSelection();
            var textReplace =  j.Title;

            if ( textReplace.indexOf( "-" ) > 3 )
                textReplace = textReplace.substring( 0, textReplace.indexOf( "-" ) );

            if ( textReplace.indexOf( ":" ) > 3 )
                textReplace = textReplace.substring( 0, textReplace.indexOf( ":" ) );

            textReplace = textReplace.trim();

            if ( textReplace.length > 64 )
                textReplace = textReplace.substring( 0, 64 ) + "..";

            if ( textReplace.length < 3 )
                return;

            quill.history.cutoff();
            
            quill.deleteText( pos.index - node.data.length, node.data.length, "user" );
            quill.insertText( pos.index - node.data.length, textReplace, { "link": node.data }, "user" );
            quill.setSelection( pos.index - node.data.length + textReplace.length );
        });
    })

    return new Delta().insert( node.data, { "link": node.data } );
}

hotlink.IsLink = function( text )
{
    if ( !text.startsWith( "http" ) )
        return false;
   
    return true;
}

hotlink.IsHotlink = function( text )
{
    if ( global.GetHotlinkType( text ) == "ec_unknown" )
        return false;
    
    return true;
}

export default hotlink;


// WEBPACK FOOTER //
// ./js/quill/hotlink.js