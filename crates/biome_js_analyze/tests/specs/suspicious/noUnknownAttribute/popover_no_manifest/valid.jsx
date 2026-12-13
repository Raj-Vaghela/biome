/* should not generate diagnostics */
<div>
	<button type="button" popoverTarget="my-popover" popoverTargetAction="toggle">
		Open Popover
	</button>
	<button type="button" popovertarget="my-popover" popovertargetaction="toggle">
		Open Popover
	</button>

	<div id="my-popover" onBeforeToggle={onBeforeToggle} popover="">
		Greetings, one and all!
	</div>
	<div id="my-popover-lower" onbeforetoggle={onBeforeToggle} popover="">
		Greetings, one and all!
	</div>
</div>;
