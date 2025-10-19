<template>
		<div class="postuser" :class="{ 'has-background-image': backgroundImage, 'is-banned': banned }">

			<div class="background-image" :style="{ 'background-image': backgroundImage }"></div>

			<div class="user-card" :style="{ 'background-image': backgroundImage }">

				<div class="user-card-header" :class="userclass">
					<div class="inner">
						<a :href="userurl">{{username}}</a>
						<span class="userlevel" :class="levelclass" :title="leveltitle">{{level}}</span>
					</div>
				</div>


				<div class="user-card-toolbar">
					<a href="">
						{{joindate}}
						<strong>joined</strong>
					</a>
					<a :href="usersearchurl + '?type=Thread'">
						{{threads}} <strong>threads</strong>
					</a>
					<a :href="usersearchurl + '?type=Reply'">
						{{posts}} <strong>posts</strong>
					</a>

					<a v-if="modtools" :href="'/moderate/user/' + userid + '/'">
						admin <strong>search</strong>
					</a>
				</div>

			</div>

			<div class="posterinfo">

				<div :class="userclass">

					<a slot="trigger">{{username}}</a>
					<span class="userlevel" :class="levelclass" :title="leveltitle">{{level}}</span>

				</div>

				<div class="postavatar">

					<img :src="avatar" :style="avatarstyle" v-if="avatar && !banned">

					<img src="https://files.facepunch.com/garry/2018/03/27/banned.png" v-if="banned">

				</div>

		</div>

	</div>
</template>

<script>

export default
{
	props : [ "banned", "joindate", "posts", "threads", "avatar", "avatarstyle", "userclass", "level", "levelclass", "leveltitle", "input", "anchor", "posted", "canedit", "postnumber", "postid", "edittime", "editinfo", "country", "ipaddress", "modtools", "deleted", "forumid", "meta", "canvote", "canreply", "userid", "threadid", "username", "userurl", "usersearchurl", "ownpost", "acceptable", "accepted", "background" ],

	computed:
	{
		backgroundImage: function()
		{
			if ( !this.background)
				return null;

			if ( this.banned )
				return null

			return 'url( \'' + this.background + '\' )';
		}
	}
}

</script>


// WEBPACK FOOTER //
// js/forum/postuser.vue