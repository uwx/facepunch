<template>
	<span>
	<b-tooltip :label="name" v-if="name">
		<a @click="Clicked" class="votebutton" :class="{ 'is-disabled': unavailable }">
			<img :src="icon">
		</a>
	</b-tooltip>
	</span>
</template>

<script>

export default
{
	props : [ "ratingid" ],

	data: function() { return { name: null, icon: null, cost: 0 } },

	methods:
	{
		Clicked: function()
		{
			this.$emit( "onclicked", this );
		}
	},

	mounted: function() 
	{
		this.name = window.ratings[ this.ratingid ].Name;
		this.icon = window.ratings[ this.ratingid ].Icon;
		this.cost = window.ratings[ this.ratingid ].Cost;

		// Cannot Afford
		if ( this.cost > window.coins )
		{
			this.unavailable = true;
			this.name = "Need " + this.cost + "x Coin" + ( this.cost > 1 ? "s" : "" );
		}
	}
}

</script>


// WEBPACK FOOTER //
// js/ratings/votebutton.vue