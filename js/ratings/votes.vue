<template>
    <span class="votes" :class="{ detail: showList }">

		<span class="votelist">
		<span v-for="vote in this.votes" :key="vote.ratingid" class="voteinfo">
			<votebutton :ratingid="vote.ratingid" :postid="postid" @onclicked="OnVoted( $event )"></votebutton>
			<span class="numvotes" @click="ToggleList()">{{vote.votes}}</span>

			<div class="votedetail">
			<div v-if="detail && detail[vote.ratingid]">

				<span v-for="user in detail[vote.ratingid]" :key="user.UserId" :class="user.UserClass">
					<a :href="user.Url">{{user.Username}}</a>
				</span>
			</div>
			</div>

		</span>
		</span>
	</span>
</template>

<script>

import votebutton from "./votebutton.vue";

export default
{
	components: { votebutton },

	props : 
	{
		data: {},
		postid: {},
		max: { default: 6 }
	},

	data: function() { return { votes: [], showList: false, detail: null } },

	computed:
	{
		isBeingLimited: function()
		{
			if ( !this.limited ) return false;
			if ( this.moreCount <= 0 ) return false;

			return true;
		},

		moreCount: function()
		{
			return this.votes.length - this.max;
		}
	},

	methods:
	{
		OnVoted: function( r )
		{
			this.$emit( "voted", r.ratingid );
		},

		ToggleLimited: function()
		{
			this.limited = !this.limited;
		},

		ToggleList: function()
		{
			this.showList = !this.showList;

			if ( this.FetchedList ) return
			this.FetchedList = true;

			fetch( "/vote/list/?postid=" + this.postid, { method: "GET", credentials: "same-origin" } )
			.then( result => 
			{
				if ( !result.ok )
					return;

				result.json().then( json =>
				{
					this.detail = json;
				})
				
			})
		}
	},

	watch:
	{
		data: function( v )
		{
			this.votes = _.map( v, ( val, idx ) => { return { ratingid: idx, votes: val } } )
			this.votes = _.orderBy( this.votes, "votes", "desc" );
		}
	}
}

</script>


// WEBPACK FOOTER //
// js/ratings/votes.vue