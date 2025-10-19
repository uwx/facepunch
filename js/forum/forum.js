import Vue from 'vue/dist/vue.min.js'

Vue.component( 'postrender', require( "./postrender.vue" ).default );
Vue.component( 'threadreply', require( "./threadreply.vue" ).default );
Vue.component( 'threadpost', require( "./threadpost.vue" ).default );
Vue.component( 'threadsubscribe', require( "./threadsubscribe.vue" ).default );
Vue.component( 'postcontent', require( "./postcontent.vue" ).default );
Vue.component( 'blogcomment', require( "./blogcomment.vue" ).default );
Vue.component( 'forumsubscribe', require( "./forumsubscribe.vue" ).default );
Vue.component( 'forumpreferences', require( "./forumpreferences.vue" ).default );
Vue.component( 'posteditor', require( "./posteditor.vue" ).default );

import "./moderation/moderation";


// WEBPACK FOOTER //
// ./js/forum/forum.js