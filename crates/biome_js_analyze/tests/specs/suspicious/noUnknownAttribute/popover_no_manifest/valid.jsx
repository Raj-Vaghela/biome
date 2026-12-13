/* should not generate diagnostics */
<div>
	<button type="button" popoverTarget="my-popover" popoverTargetAction="toggle">
		Open Popover
	</button>

	<div id="my-popover" onBeforeToggle={onBeforeToggle} popover="">
		Greetings, one and all!
	</div>
</div>;
