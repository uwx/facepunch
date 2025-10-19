
var ValidateUrl = function( url )
{
    if ( url.startsWith( "http" ))
        return url;

    url = url.replace( /\[\/?([^\]]+)\]/g, "" );
    url = url.trim();
    
    if ( url.startsWith( "http://" ))
        return url;

    if ( url.startsWith( "https://" ))
        return url;

    return null;
}

var handlers = 
{
    img: function( full, content, attributes, op )
    {
        content = ValidateUrl( content );
        if ( !content ) return;

        op.push( { insert: { hotlink: { url: content, force: 'image' } } } )
    },

    t: function( full, content, attributes, op )
    {
        content = ValidateUrl( content );
        if ( !content ) return;

        op.push( { insert: { hotlink: { url: content, style: 'thumb', force: 'image' } } } )
    },

    thumb: function( full, content, attributes, op )
    {
        content = ValidateUrl( content );
        if ( !content ) return;

        op.push( { insert: { hotlink: { url: content, style: 'thumb', force: 'image' } } } )
    },

    img_thumb: function( full, content, attributes, op )
    {
        content = ValidateUrl( content );
        if ( !content ) return;

        op.push( { insert: { hotlink: { url: content, style: 'thumb', force: 'image' } } } )
    },

    video: function( full, content, attributes, op )
    {
        content = ValidateUrl( content );
        if ( !content ) return;

        op.push( { insert: { hotlink: { url: content, style: 'thumb' } } } )
    },

    vid: function( full, content, attributes, op )
    {
        content = ValidateUrl( content );
        if ( !content ) return;

        op.push( { insert: { hotlink: { url: content } } } )
    },

    media: function( full, content, attributes, op )
    {
        content = ValidateUrl( content );
        if ( !content ) return;

        op.push( { insert: { hotlink: { url: content, style: 'thumb' } } } )
    },

    hd: function( full, content, attributes, op )
    {
        content = ValidateUrl( content );
        if ( !content ) return;

        op.push( { insert: { hotlink: { url: content, style: 'thumb' } } } )
    },

    url: function( full, content, attributes, op )
    {
        var url = content;

        if ( attributes )
        {
            url = _.trim( attributes, '\'="' );
        }

        if ( !url.includes( "://" ))
            url = "http://" + url;

        if ( !url.startsWith( "http://" ) && !url.startsWith( "https://" ))
        {
            op.push( { insert: content } )
            op.push( { insert: ' ' } )
            return;
        }

        op.push( { insert: content, attributes: { link: url } } )
        op.push( { insert: ' ' } )
    },

    editline: function( full, content, attributes, op )
    {
        op.push( { insert: "Edited " + content + "\n", attributes: { bold: true } } )
    },

    highlight: function( full, content, attributes, op )
    {
        op.push( { insert: content, attributes: { bold: true } } )
    },

    b: function( full, content, attributes, op )
    {
        op.push( { insert: content, attributes: { bold: true } } )
    },

    u: function( full, content, attributes, op )
    {
        op.push( { insert: content, attributes: { underlined: true } } )
    },

    noparse: function( full, content, attributes, op )
    {
        op.push( { insert: content } )
    },

    del: function( full, content, attributes, op )
    {
        op.push( { insert: content, attributes: { strikethrough: true } } )
    },

    i: function( full, content, attributes, op )
    {
        op.push( { insert: content, attributes: { italic: true } } )
    },

    sp: function( full, content, attributes, op )
    {
        op.push( { insert: content, attributes: { spoiler: true } } )
    },

    spoiler: function( full, content, attributes, op )
    {
        op.push( { insert: content, attributes: { spoiler: true } } )
    },
    
    quote: function( full, content, attributes, op )
    {
        var info = attributes.match ( /=([^;]+)/ );
        var name = "";

        if ( info )
        {
            name = info[1]
        }

        op.push( { insert: { postquote: { text: content, username: name } } } )
    },

    code: function( full, content, attributes, op )
    {
        op.push( { insert: content, attributes: { 'code-block': true } } )
        op.push( { insert: '\n', attributes: { 'code-block': true } } )
    },

    lua: function( full, content, attributes, op )
    {
        op.push( { insert: content, attributes: { 'code-block': true } } )
        op.push( { insert: '\n', attributes: { 'code-block': true } } )
    },
}


function handleTag( tag, full, attributes, content, op )
{
    var h = handlers[ tag ];
    if ( h )
    {
        h( full, content, attributes, op );
    }
    else
    {
        console.log( "Unhandled Tag: " + tag );
        op.push( { insert: full, attributes: { bold: true } } )
    }
}

function parseTag( op, str, pos )
{
    var substr = str.substr( pos );

    var tagName = substr.match( /^\[([^\[\] \=]+)/ );
    if ( tagName == null )
    {
        console.log( "No Match Tag: " + substr );
        return false;
    }

    tagName = tagName[1];

    var r = new RegExp( "\\["+tagName+"(([^\\[\\]]?)+)\\]([\\s\\S]*?)\\[\\/"+tagName+"\\]", "i" );

    var match = substr.match( r );
    if ( match == null )
    {
        r = new RegExp( "\\["+tagName+"(='(.?)+')\\]([\\s\\S]*?)\\[\\/"+tagName+"\\]", "i" );
        match = substr.match( r );
        if ( match == null )
        {
            console.log( "Couldn't get closing tag: " + r + " => " +  substr );
            return false;
        }
    }

    var full = match[0];
    var attributes = match[1]
    var contents = match[3]

    handleTag( tagName.toLowerCase(), full, attributes, contents, op );

    return pos + full.length - 1;
}

function BBCodeToDelta( str )
{
    var op = [];
    var insert = ""

    // Strip out tags that we won't be parsing
    str = str.replace( /\[(\/)?table([^\]]+)?]/gi, "" );
    str = str.replace( /\[(\/)?tr([^\]]+)?]/gi, "" );
    str = str.replace( /\[(\/)?td([^\]]+)?]/gi, "" );

    // First of all, remove any inner quotes

    var innerQuotes = str.match ( /\[quote(?:[\s\S]*)?(\[quote(?:[\s\S]*)?\[\/quote\])(?:[\s\S]*)?\[\/quote/ );
    if ( innerQuotes )
    {
        console.log( innerQuotes )
    }


    for ( var i =0; i< str.length; i++ )
    {
        if ( str[i] == '[' )
        {
            if ( insert.length > 0 )
            {
                op.push( { insert: insert } ); // finish inserting
                insert = "";
            }

            var skip = parseTag( op, str, i );
            if ( skip )
            {
                i = skip;
                continue;
            }
        }

        insert += str[i];
    }

    if ( insert.length > 0 )
    {
        op.push( { insert: insert } );
    }

    return JSON.stringify( { ops: op } );
}

export default BBCodeToDelta;


// WEBPACK FOOTER //
// ./js/quill/bbcode.js