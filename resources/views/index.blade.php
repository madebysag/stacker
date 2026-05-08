<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title>Stacker - your task tracker</title>
        <link rel="stylesheet" href="{{ asset("/css/app.css") }}" />
        <script type="module" src="/js/index.js" defer ></script>

    </head>
    <body>
        <header>
            <div class="logo">S T A C K E R</div>
            <p>Your minimalistic task tracker</p>
        </header>
        
        <section class="empty">
            <img src="/static/big trash.svg" alt="Empty Can" />
            <h4>No task stacked</h4>
            <p>Click the button below to start <em>stacking</em></p>
            <button type="button" class="add_btn"><img src="/static/plus.svg" alt="Add Icon"></button>
        </section>

        <form>
            <div class="indicator"></div>
            <main>{{-- <x-task></x-task>
                <x-task></x-task>
                <x-task></x-task>
                <x-task></x-task>
                <x-task></x-task>
                <x-task></x-task>
                <x-task></x-task>
                <x-task></x-task>
                <x-task></x-task>
                <x-task></x-task>
                <x-task></x-task> --}}</main>
        </form>

        <template id="taskTemplate"><x-task></x-task></template>

        <footer>
            <button type="button"><img src="/static/plus.svg" alt="Add Icon" /></button>
            <small>BUILT BY MADEBYSAG</small>
        </footer>
    </body>
</html>
