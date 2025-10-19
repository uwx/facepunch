import Vue from 'vue/dist/vue.min.js'

Vue.component( 'pagnation', require( './generic/pagnation.vue' ).default );
Vue.component( 'timeago', require( "./generic/timeago.vue" ).default );
Vue.component( 'user', require( "./generic/user.vue" ).default );
Vue.component( 'forum', require( "./generic/forum.vue" ).default );
Vue.component( 'thread', require( "./generic/thread.vue" ).default );
Vue.component( 'post', require( "./generic/post.vue" ).default );
Vue.component( 'timelength', require( "./generic/timelength.vue" ).default );
Vue.component( 'actionbutton', require( "./generic/actionbutton.vue" ).default );
Vue.component( 'expandable', require( "./generic/expandable.vue" ).default );
Vue.component( 'fileupload', require( "./generic/fileupload.vue" ).default );
Vue.component( 'userselect', require( "./generic/userselect.vue" ).default );
Vue.component( 'searchbox', require( "./generic/searchbox.vue" ).default );

Vue.component( 'alerts', require( "./alerts/alerts.vue" ).default );

Vue.component( 'item_change_background', require( "./coinshop/item_change_background.vue" ).default );
Vue.component( 'item_change_username', require( "./coinshop/item_change_username.vue" ).default );

Vue.component( 'userprofile', require( "./site/userprofile.vue" ).default );


Vue.directive( 'click-outside',
	{
		bind: function ( el, binding, vnode ) 
		{
			el.event = function ( event ) 
			{
				// here I check that click was outside the el and his childrens
				if ( !( el == event.target || el.contains( event.target ) ) )
				{
					// and if it did, call method provided in attribute value
					vnode.context[ binding.expression ]( event );
				}
			};

			document.body.addEventListener( 'click', el.event )
		},

		unbind: function ( el ) 
		{
			document.body.removeEventListener( 'click', el.event )
		},

	} );


// WEBPACK FOOTER //
// ./js/components.js