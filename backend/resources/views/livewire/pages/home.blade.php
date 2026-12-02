<div class="flex min-h-screen flex-col bg-background font-sans text-foreground">
    <x-landing.site-header :review-count="$reviewCount" :promo-expiry="$config['promoExpiry']" />

    <x-landing.hero-section :review-count="$reviewCount" />
    <x-landing.video-demo-section />
    <x-landing.product-collection-section :products="$products" :promo-expiry="$config['promoExpiry']" />
    <x-landing.lineup-section />
    <x-landing.how-to-order-section />
    <x-landing.track-order-section :example-order-id="$config['defaultOrderId']" />
    <x-landing.reviews-section :reviews="$reviews" />
    <x-landing.site-footer :studio="$config['studio']" />
</div>
