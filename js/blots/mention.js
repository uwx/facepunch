import Quill from 'quill/dist/quill.js';

var Embed = Quill.import('blots/embed');

class MentionBlot extends Embed 
{ 
    static create( value ) 
    {
        let node = super.create();

        node.setAttribute( 'userid', value.userid );
        node.setAttribute( 'username', value.username );
        node.setAttribute( 'spellcheck', false );

        const a = document.createElement('a')
        a.setAttribute( 'spellcheck', false );
        a.href = "/u/" + value.userid + "/" + encodeURI( value.username ) + "/";
        a.textContent = value.username;

        node.appendChild( a );

        return node;
    }
    
    static value(node) 
    {
        return { userid: node.getAttribute('userid'), username: node.getAttribute('username') }
    }
}

MentionBlot.blotName = 'mention';
MentionBlot.tagName = 'mention';

Quill.register( MentionBlot );



// WEBPACK FOOTER //
// ./js/blots/mention.js