<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="author" content="Kayu Story">

        <title>@yield('title', 'Kayu Story · Every Wood Tells a Story')</title>
        <meta name="description" content="@yield('description', 'Studio kerajinan kado kayu personal berbasis di Jakarta. Spinning Box foto kayu putar berlampu LED hangat dan charger Type-C.')">

        <meta property="og:title" content="@yield('title', 'Kayu Story · Every Wood Tells a Story')">
        <meta property="og:description" content="Kado foto kayu putar personal dengan lampu LED hangat dan charger modern Type-C.">
        <meta property="og:type" content="website">
        <meta name="twitter:card" content="summary_large_image">

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@500;700&family=Manrope:wght@400;600;700&display=swap" rel="stylesheet">

        <link rel="icon" href="/favicon.ico" type="image/x-icon">
        <link rel="apple-touch-icon" href="/favicon.png">

        @vite(['resources/css/app.css', 'resources/js/app.js'])

        @livewireStyles
        @stack('head')
    </head>
    <body class="font-sans antialiased">
        @yield('content')

        @livewireScripts
    </body>
</html>
