import Quill from 'quill/dist/quill.js';
import Vue from 'vue/dist/vue.min.js'
import EmbedComponent from './embed/main.vue'

var component = Vue.extend( EmbedComponent )

let BlockEmbed = Quill.import( 'blots/block/embed' );

class BlockHotlink extends BlockEmbed  
{
	static create( value ) 
	{
		let node = super.create();

		if ( value.force == "undefined" )
			value.force = "";

		node.contentEditable = false;
		node.setAttribute( 'url', value.url );
		node.setAttribute( 'force', value.force );
		node.setAttribute( 'settings', value.settings );

		if ( value.thumb )
			node.classList.add( "thumbnail" )

		const c = document.createElement( 'div' )
		node.appendChild( c )

		var instance = new component( { propsData: value } );
		instance.node = node;
		if ( value.settings )
		{
			try
			{
				instance.settings = JSON.parse( value.settings );
			}
			catch ( e )
			{

			}
		}
		instance.$mount( c );

		return node;
	}

	static value( node ) 
	{
		var r = { url: node.getAttribute( 'url' ) }

		var force = node.getAttribute( 'force' );
		if ( force ) r.force = force;

		var settings = node.getAttribute( 'settings' );
		if ( settings ) r.settings = settings;

		r.thumb = node.classList.contains( 'thumbnail' );

		return r;
	}
}

BlockHotlink.blotName = 'hotlink';
BlockHotlink.tagName = 'hotlink';

Quill.register( BlockHotlink );




// WEBPACK FOOTER //
// ./js/blots/hotlink.js