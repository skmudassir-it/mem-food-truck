# Mem Food Truck — Image Generation Guide

## Image Prompts for All Assets

All prompts should use cinematic food photography style with:
- Warm amber/golden hour lighting
- Dark moody background with bokeh
- Steam rising where applicable
- Shallow depth of field
- 8K quality
- Memphis street food aesthetic

---

### HERO IMAGE (Landscape 16:9)
**Filename:** `hero-fallback.jpg`

> A cinematic street scene on a Memphis street at golden hour/night, featuring a modern sleek black food truck branded "MEM FOOD TRUCK" with warm glowing neon sign, steam rising from the service window, warm amber lighting, shallow depth of field, bokeh city lights in background, cinematic color grading with teal shadows and warm highlights, 8K

### HERO VIDEO STILLS (Landscape 16:9, 5 frames for video)
**Folder:** `videos/frames/`

> Cinematic push-in shot of Memphis street at night, modern food truck with "Mem Food Truck" neon sign glowing, steam rising from fresh-cooked food, warm amber street lights, shallow depth of field, smooth camera drift, 8K

---

### MENU ITEMS (Square 1:1)

**Chicken Sandwich** → `public/images/chicken-sandwich.png`
> Extreme close-up cinematic food photography of a crispy fried chicken sandwich, golden crispy coating, steam rising dramatically, fresh soft bun, crisp lettuce and signature sauce visible, warm amber lighting from above, dark moody background with bokeh city lights, shallow depth of field, 8K, Memphis street food vibe

**Fries** → `public/images/fries.png`
> Cinematic close-up of perfectly golden crispy french fries piled in a paper cone, salt crystals glistening, steam rising, warm amber backlight creating rim light, dark moody background with bokeh, shallow depth of field, 8K food photography

**Lemonade** → `public/images/lemonade.png`
> Cinematic close-up of an ice-cold glass of fresh lemonade with heavy condensation droplets on the glass, lemon slice on the rim, warm golden hour rim lighting, dark moody background, bokeh lights, shallow depth of field, 8K

**Chicken Wings** → `public/images/wings.png`
> Cinematic close-up of glistening crispy chicken wings coated in glossy sauce, steam rising dramatically, warm amber and red lighting, dark moody background with bokeh, Nashville hot style, shallow depth of field, 8K food photography

**Salad** → `public/images/salad.png`
> Cinematic close-up of a vibrant fresh salad with colorful mixed greens, cherry tomatoes, water droplets on leaves, golden hour side lighting, dark moody background, shallow depth of field, 8K food photography

**Smoked Chicken BBQ** → `public/images/smoked-bbq.png`
> Cinematic close-up of smoked BBQ chicken with rich dark sauce and visible char marks, smoke wisps rising, warm golden backlight, dark moody background, Memphis BBQ style, shallow depth of field, 8K food photography

**Single Patty Burger** → `public/images/burger-single.png`
> Cinematic close-up of a juicy chicken burger with steam rising, melted cheese dripping down the sides, toasted brioche bun, fresh lettuce and tomato, warm amber lighting, dark moody background, bokeh, shallow depth of field, 8K food photography

**Double Patty Burger** → `public/images/burger-double.png`
> Cinematic close-up of a towering double patty chicken burger, two patties stacked with melted cheese between them, steam rising, toasted bun, warm amber lighting, dark moody background, bokeh, shallow depth of field, 8K food photography

**Chicken Dumplings** → `public/images/dumplings.png`
> Cinematic close-up of delicate steamed chicken dumplings with golden-brown crispy bottoms, steam rising dramatically, small bowl of dipping sauce visible, warm amber lighting, dark moody background, bokeh, shallow depth of field, 8K food photography

---

### COMBO IMAGES (Square 1:1)

**Mem Classic Combo** → `public/images/combo-classic.png`
> Cinematic editorial flat-lay photo of a complete combo meal on a dark wooden surface: crispy chicken sandwich center frame, golden fries in a paper cone, ice-cold drink with condensation, warm amber top lighting, dark moody background with bokeh, Memphis night vibe, shallow depth of field, 8K food photography

**Wing Night Combo** → `public/images/combo-wing.png`
> Cinematic editorial photo of crispy glazed chicken wings piled high on a dark plate, large portion of golden fries, ice-cold large drink with heavy condensation, steam rising, warm amber and red accent lighting, dark moody background, Memphis late-night energy, shallow depth of field, 8K

**BBQ Feast Combo** → `public/images/combo-bbq.png`
> Cinematic editorial photo of smoked BBQ chicken with rich sauce, fresh vibrant salad in a bowl, large ice-cold drink, smoke wisps, warm golden backlight, dark moody background, shallow depth of field, 8K food photography

**Burger Lover Combo** → `public/images/combo-burger.png`
> Cinematic editorial photo of a towering double chicken burger, large portion of golden fries, ice-cold large drink, steam rising, warm amber lighting, dark moody background, shallow depth of field, 8K food photography

**Dumpling Snack Combo** → `public/images/combo-dumplings.png`
> Cinematic editorial photo of delicate steamed chicken dumplings with dipping sauce, ice-cold medium drink with condensation, steam rising, warm amber lighting, dark moody background, shallow depth of field, 8K food photography

---

## How to Generate

### Option A: Using FAL AI (Recommended)
```bash
FAL_KEY="your_key_id:your_key_secret"

# Generate a single image
curl -s -X POST "https://fal.run/fal-ai/flux-pro/v1.1"   -H "Authorization: Key $FAL_KEY"   -H "Content-Type: application/json"   -d '{
    "prompt": "YOUR_PROMPT_HERE",
    "image_size": "square_hd",
    "num_images": 1,
    "safety_tolerance": "2"
  }' | jq -r '.images[0].url' | xargs curl -s -o output.png
```

### Option B: Using this agent's built-in image_generate tool
Use the image_generate tool with each prompt and aspect_ratio ("landscape" for hero, "square" for menu items).

### Option C: Using Pollinations (free, no key)
```
https://image.pollinations.ai/prompt/DESCRIBE_YOUR_IMAGE_HERE?width=1024&height=1024&nologo=true
```

---

## Hero Video Creation Guide

After generating all images, create a cinematic hero loop:

### Step 1: Generate the video frames (5 stills)
Use FAL's Kling image-to-video to animate the hero image:

```bash
# First generate the hero still
# Then animate it with Kling
curl -s --max-time 180 -X POST "https://fal.run/fal-ai/kling-video/v1.6/standard/image-to-video"   -H "Authorization: Key $FAL_KEY"   -H "Content-Type: application/json"   -d '{
    "prompt": "Slow cinematic push-in camera motion with subtle drift, gentle steam rising, neon sign glow pulsing softly, smooth elegant movement, no jerky or sudden motions",
    "image_url": "URL_OF_HERO_IMAGE",
    "duration": "5"
  }'
```

### Step 2: Download and place the video
Save output as: `public/videos/hero-loop.mp4`

### Step 3: Alternative — Create a slideshow loop with FFmpeg
If Kling is not available, create a smooth slideshow from the generated images:

```bash
# Create a 15-second cinematic slideshow from all menu images
ffmpeg -framerate 1/3 -i public/images/frame_%02d.png   -c:v libx264 -pix_fmt yuv420p   -vf "fps=30,format=yuv420p,zoompan=z='min(zoom+0.0005,1.1)':d=90:s=1920x1080"   -t 15 public/videos/hero-loop.mp4
```

### Step 4: Integration
The hero section in `app/components/HeroSection.tsx` already has:
- `<video>` element with autoplay, muted, loop, playsInline
- Fallback poster image (`/images/hero-fallback.jpg`)
- Dark gradient overlays for text readability
- Parallax animation

Just place the MP4 at `public/videos/hero-loop.mp4` and the poster at `public/images/hero-fallback.jpg`.
