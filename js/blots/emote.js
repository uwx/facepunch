import Quill from 'quill/dist/quill.js';
import Vue from 'vue/dist/vue.min.js'
import emote from './emote.vue'

var emoteComponent = Vue.extend( emote )

let Embed = Quill.import( 'blots/embed' );

class BlockEmote extends Embed  
{
	static create( value ) 
	{
		let node = super.create();

		const c = document.createElement( 'span' )
		node.appendChild( c )
		node.className += "embed emote";
		node.contentEditable = false;
		node.setAttribute( 'emoteid', value );

		var instance = new emoteComponent( { propsData: { emoteid: value } } );
		instance.$mount( c );

		return node;
	}

	static value( node ) 
	{
		return node.getAttribute( 'emoteid' )
	}
}

BlockEmote.blotName = 'emote';
BlockEmote.tagName = 'emote';

Quill.register( BlockEmote );



// WEBPACK FOOTER //
// ./js/blots/emote.js