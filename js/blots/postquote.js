import Quill from 'quill/dist/quill.js';
import Vue from 'vue/dist/vue.min.js'
import postquote from './postquote.vue'

var component = Vue.extend( postquote )

let BlockEmbed = Quill.import( 'blots/block/embed' );

var keys =
	[
		"text",
		"forumid",
		"threadid",
		"postid",
		"postnumber",
		"username",
		"userid"
	]

class BlockPostquote extends BlockEmbed  
{
	static create( value ) 
	{
		let node = super.create();

		node.contentEditable = false;

		for ( var k in keys )
		{
			var v = keys[ k ];
			node.setAttribute( v, value[ v ] );
		}

		const c = document.createElement( 'div' )
		node.appendChild( c )

		var instance = new component( { propsData: value } );
		instance.$mount( c );

		return node;
	}

	static value( node ) 
	{
		var v = {};

		for ( var k in keys )
		{
			var kk = keys[ k ];
			v[ kk ] = node.getAttribute( kk );
		}

		return v;
	}
}

BlockPostquote.blotName = 'postquote';
BlockPostquote.tagName = 'postquote';

Quill.register( BlockPostquote );



// WEBPACK FOOTER //
// ./js/blots/postquote.js