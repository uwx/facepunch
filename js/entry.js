import Vue from 'vue/dist/vue.min.js'
import Quill from 'quill/dist/quill.js';
import Delta from 'quill-delta';
import Cookies from 'js-cookie';
import stickybits from 'stickybits';
import $ from 'jquery/dist/jquery.slim.js';

import Buefy from 'buefy'
Vue.use( Buefy );

window.hljs.registerLanguage( 'cpp', require( 'highlight.js/lib/languages/cpp' ) );
window.hljs.registerLanguage( 'cs', require( 'highlight.js/lib/languages/cs' ) );
window.hljs.registerLanguage( 'lua', require( 'highlight.js/lib/languages/lua' ) );
window.hljs.registerLanguage( 'htmlbars', require( 'highlight.js/lib/languages/htmlbars' ) );
window.hljs.registerLanguage( 'php', require( 'highlight.js/lib/languages/php' ) );
window.hljs.registerLanguage( 'css', require( 'highlight.js/lib/languages/css' ) );

global.Vue = Vue;
global.Quill = Quill;
global.Delta = Delta;
global.$ = $;

import './quill/quill.js';
import './forum/forum.js';
import './components.js'

import './blots/postquote.js';
import './blots/hotlink.js';
import './blots/spoiler.js';
import './blots/mention.js';
import './blots/emote.js';

import '@mdi/font/css/materialdesignicons.min.css'
import '../styles/forum.scss';

global.PageEnd = function ()
{
	stickybits( '#header', { useStickyClasses: true, noStyles: true } );

	var fb = document.getElementById( 'footbar' );
	if ( fb != null )
	{
		document.body.appendChild( fb );
	}

	function SetSection( t, header, b )
	{
		if ( !b )
		{
			$( t ).addClass( 'sectionhidden' );
			$( header ).addClass( 'is-closed' );

			Cookies.set( 'section-' + t, '0', { expires: 7 } );
		}
		else
		{
			$( t ).removeClass( 'sectionhidden' );
			$( header ).removeClass( 'is-closed' );

			Cookies.set( 'section-' + t, '1', { expires: 7 } );
		}
	}

	var toggles = $( '.sectiontoggle' );
	toggles.each( ( i, e ) =>
	{
		var t = e.getAttribute( 'target' );
		var val = Cookies.get( 'section-' + t );

		if ( val == '0' ) SetSection( t, e, false )
		if ( val == '1' ) SetSection( t, e, true )

	} )

	toggles.click( function ( e )
	{
		e.preventDefault();
		var t = $( this ).attr( 'target' );
		if ( !$( t ).hasClass( 'sectionhidden' ) ) SetSection( t, this, false );
		else SetSection( t, this, true );
	} )


	$( window ).keypress( function ( event ) 
	{
		if ( event.which == "96" )
		{
			$( "html" ).toggleClass( "devmode" );
		}
	} );
}


document.addEventListener( "DOMContentLoaded", function ()
{
	var $toggle = $( '#nav-toggle' );
	var $menu = $( '#nav-menu' );

	$toggle.click( function ()
	{
		$( this ).toggleClass( 'is-active' );
		$menu.toggleClass( 'is-active' );
	} );
} );

global.SaveSubforums = function ( forumid, e )
{
	e = $( e );
	var checkboxes = e.find( 'input:checkbox:not(:checked)' );

	var str = "";

	checkboxes.each( ( i, c ) =>
	{
		str += $( c ).attr( 'forumid' ) + ",";
	} );

	console.log( str );

	var data = new FormData();
	data.append( "forumid", forumid );
	data.append( "subforums", str );

	fetch( "/user/subforums/", { method: "POST", body: data, credentials: "same-origin" } )
		.then( result => 
		{
			location.reload();
		} )

}


// WEBPACK FOOTER //
// ./js/entry.js