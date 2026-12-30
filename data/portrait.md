# Living portrait artwork

The 52 WebP frames in [artwork/face](../artwork/face/) come from the supplied portrait and whole-head animation sheets produced with the built-in image generation tool. The original attachment supplies the resting frame. The two intermediate gaze and eyelid sheets used the main gaze grid as the edit source. The remaining edits used the original portrait.

The avatar opens on the forward-facing resting frame. Cursor position and scrolling do not steer its gaze. The scripted idle animations still use directional frames. The loader skips the four unused downward directions.

Each selected grid cell is exported as a single square texture. The renderer uses the same UV coordinates across the set and limits transitions to 70 ms. Changing a frame only requires replacing its WebP file at the same scale. The eyes are near (0.40, 0.45) and (0.58, 0.43) in normalized image coordinates.

## Generation prompts

These prompts document the original sheets. Only the frames listed in [expressions.ts](../src/portrait/expressions.ts) are used on the site.

### Full-size closed eyes

```text
Identity-preserving edit. Produce ONE single 1:1 square high resolution picture. Edit the supplied smiling portrait so that he has both eyes gently, peacefully closed, fully shut relaxed eyelids. Maintain the same happy smile with teeth showing. This is the very first frame of a blinking animation. This needs to be registered to the reference, exactly aligned, keep ALL other pixels identical. Lock the young adult man's identity, skin texture, brows, moustache, teeth, black hair, tilt, chin, floating rounded neck cutoff, and lighting. Keep existing placement within 1:1 square frame including wide margins on all sides so that it perfectly overlaps the input. Same black background. Nothing else in the frame.
```

### Main gaze grid

```text
Identity-preserving edit of the uploaded image for an interactive portfolio. Make a professional ANIMATION SPRITE SHEET asset, in portrait 3:4 format. Exactly THREE perfectly even columns by THREE equal rows = NINE separate identical-sized floating heads of this exact same young adult man with dark, wavy hair in an invisible 3x3 grid. Pure pitch black background #000000, NO dividers, captions, borders, text, markings, labels, sparkles, clothing, or decorations. KEEP THE ORIGINAL FACE and high quality detailed 3D photorealistic rendering, complexion, moustache, hair, jaw, hair highlights, smile, head tilt (eye on the viewer's left slightly lower), lighting direction, focal length and precise scale. Each head fully visible and centered within its own grid cell from top of hair to the short rounded bottom of the neck exactly as reference, every single head floats with its own all-around margin, black space above and below. Keep camera locked: silhouettes, positions and rotation of ALL heads must stay IDENTICAL for animation. Each cell should be filled 91% high with the head. High resolution, crisp skin detail. Change ONLY the features specified below in each grid cell. This is an eye tracking animation sequence. Preserve SAME SMILING EXPRESSION WITH TEETH visible, slight head tilt, and front-facing head EVERYWHERE as the original photo. The ONLY thing to change is the GAZE DIRECTION OF THE TWO EYEBALLS. Keep the head perfectly still. Dark pupils looking in the following distinct directions with plenty of sclera on the opposite side. Each points to its own corner or edge, as if tracking a mouse cursor. Upper row gazes upward, bottom row gazes down. From viewer's point of view:
TOP ROW left to right: eyes looking diagonally to upper LEFT corner, eyes looking straight UP at the sky, eyes looking diagonally to upper RIGHT corner.
MIDDLE ROW left to right: eyes looking far to the viewer's LEFT edge, eyes looking straight at camera, eyes looking far to the viewer's RIGHT edge.
BOTTOM ROW left to right: eyes looking down to lower LEFT, eyes looking straight DOWN below chin, eyes looking down to lower RIGHT. All eyes OPEN, both eyes moving together, natural distinct visible gaze tracking. No head turn. No head movement. No graphic symbols anywhere.
```

### Intermediate gaze directions

```text
Edit target is the existing 3x3 sprite sheet of nine identical floating heads of a smiling young adult man in front of pure black. Use it as the master, keep ALL PIXELS identical to this sheet except for the pupils and upper eyelids. This is the in-between sequence for an eye tracking animation. Keep the exact positions, head angle, lighting, identity, smile, size, shapes and hairstyles, nine cells, aspect ratio, and black margins. Only change the gaze directions of the eyes, facing these clock positions from viewer's perspective (9 o'clock = viewer's left edge, 3 o'clock = viewer's right edge).
TOP ROW left: looking 11 o'clock (both pupils very high up, slightly toward viewer's left). TOP MIDDLE: looking 1 o'clock (very high up slightly right). TOP RIGHT: looking 2:20 (toward right edge slightly above eye level).
MIDDLE ROW left: looking 9:40 (toward left edge slightly above eye level). MIDDLE CENTER: same as reference, looking at viewer. MIDDLE RIGHT: looking 3:40 (far right slightly down).
BOTTOM ROW left: looking 8:20 (far left slightly below eye level). BOTTOM CENTER: looking 7 o'clock (low down, slightly left). BOTTOM RIGHT: looking 5 o'clock (low down, slightly right).
No text, grid lines, graphics, clocks or numbers. Just the nine floating heads.
```

### Half blink, winks, crossed eyes, hearts and stars

```text
Edit this exact animation sprite sheet for facial animation. Keep all nine heads absolutely stationary and exactly aligned at the current locations. Preserve the EXACT composition of 3 columns of 3 floating smiling faces, including head shapes, scale, aspect ratio, smile showing teeth and identical black background. Only edit the eyes of these smiling faces.
Upper row: FIRST slightly lowered eyelids, second both eyes nearly half closed, THIRD both eyes completely closed with eyelids fully shut.
Middle row: FIRST winking with viewer's left eye closed, right eye looks at camera. SECOND is identical to the original center looking into camera. THIRD winking with viewer's right eye closed, left eye looks at camera. 
Bottom row: FIRST both eyes crossed inwards looking at the tip of the nose. SECOND both eyes replaced with bright glossy red heart eyes. THIRD both eyes replaced with bright golden five-pointed star eyes.
Do NOT change any other details, keep the photographic 3D realism, matching fine details of the skin, smile, exact angle of each head, silhouette, neck, lighting, teeth, hair and shadows exactly as original. No text or decoration.
```

### Dizzy expression

```text
Identity-preserving edit of the uploaded image for an interactive portfolio. Make a professional ANIMATION SPRITE SHEET asset, in portrait 3:4 format. Exactly THREE perfectly even columns by THREE equal rows = NINE separate identical-sized floating heads of this exact same young adult man with dark, wavy hair in an invisible 3x3 grid. Pure pitch black background #000000, NO dividers, captions, borders, text, markings, labels, sparkles, clothing, or decorations. KEEP THE ORIGINAL FACE and high quality detailed 3D photorealistic rendering, complexion, moustache, hair, jaw, hair highlights, smile, head tilt (eye on the viewer's left slightly lower), lighting direction, focal length and precise scale. Each head fully visible and centered within its own grid cell from top of hair to the short rounded bottom of the neck exactly as reference, every single head floats with its own all-around margin, black space above and below. Keep camera locked: silhouettes, positions and rotation of ALL heads must stay IDENTICAL for animation. Each cell should be filled 91% high with the head. High resolution, crisp skin detail. Change ONLY the features specified below in each grid cell. All cells feature the exact same original wide toothy smile and absolutely no movement or changes except to eyes.
Top row left to right: (1) gaze straight ahead like the original. (2) both eyes half closed, halfway through a blink. (3) eyes fully shut, relaxed closed eyelids smiling.
Middle row: (4) wink with the viewer's LEFT eye closed and other eye open. (5) wink with viewer's RIGHT eye closed, opposite eye open. (6) both eyes cross-eyed looking inward at the nose.
Bottom row: (7) lovestruck, big glossy red hearts for eyes. (8) starstruck, bright golden stars for eyes. (9) dizzy with spiral eyes.
No floating decorations, draw effects directly on eyes. Red and gold ONLY for bottom row.
```

### Reactions to dragging and tapping

```text
Identity-preserving edit of the uploaded image for an interactive portfolio. Make a professional ANIMATION SPRITE SHEET asset, in portrait 3:4 format. Exactly THREE perfectly even columns by THREE equal rows = NINE separate identical-sized floating heads of this exact same young adult man with dark, wavy hair in an invisible 3x3 grid. Pure pitch black background #000000, NO dividers, captions, borders, text, markings, labels, sparkles, clothing, or decorations. KEEP THE ORIGINAL FACE and high quality detailed 3D photorealistic rendering, complexion, moustache, hair, jaw, hair highlights, smile, head tilt (eye on the viewer's left slightly lower), lighting direction, focal length and precise scale. Each head fully visible and centered within its own grid cell from top of hair to the short rounded bottom of the neck exactly as reference, every single head floats with its own all-around margin, black space above and below. Keep camera locked: silhouettes, positions and rotation of ALL heads must stay IDENTICAL for animation. Each cell should be filled 91% high with the head. High resolution, crisp skin detail. Change ONLY the features specified below in each grid cell. Make an expressive ANIMATION face atlas of distinct, funny EMOTIONAL reactions. 
TOP ROW left to right: 1 shocked surprised with big round eyes and mouth O, 2 ouch wincing in pain eyes squeezed shut teeth clenched, 3 scared terrified screaming wide open mouth in alarm. 
MIDDLE ROW: 4 angry scowl frowning and furrowed brows, 5 scrunched face as if smelling something bad squinted eyes wrinkled nose, 6 crying sadly with tears streaming down cheeks. 
BOTTOM ROW: 7 deadpan completely emotionless closed mouth, 8 large cheerful goofy grin showing teeth with squinted happy eyes, 9 laughing out loud mouth wide open in joy with eyes nearly closed. 
No other changes, preserve his identity, keep heads all at identical angle and scale.
```

### Playful expressions

```text
Identity-preserving edit of the uploaded image for an interactive portfolio. Make a professional ANIMATION SPRITE SHEET asset, in portrait 3:4 format. Exactly THREE perfectly even columns by THREE equal rows = NINE separate identical-sized floating heads of this exact same young adult man with dark, wavy hair in an invisible 3x3 grid. Pure pitch black background #000000, NO dividers, captions, borders, text, markings, labels, sparkles, clothing, or decorations. KEEP THE ORIGINAL FACE and high quality detailed 3D photorealistic rendering, complexion, moustache, hair, jaw, hair highlights, smile, head tilt (eye on the viewer's left slightly lower), lighting direction, focal length and precise scale. Each head fully visible and centered within its own grid cell from top of hair to the short rounded bottom of the neck exactly as reference, every single head floats with its own all-around margin, black space above and below. Keep camera locked: silhouettes, positions and rotation of ALL heads must stay IDENTICAL for animation. Each cell should be filled 91% high with the head. High resolution, crisp skin detail. Change ONLY the features specified below in each grid cell. Make a playful animated facial expression atlas, each variation based on the original. TOP ROW left to right: 1 blowing a kiss, eyes shut lips puckered, 2 cheeky smile sticking his tongue out, 3 cheeks puffed out with air, mouth tight shut. 
MIDDLE ROW: 4 cross eyed with lips pulled into an exaggerated fish face sucking cheeks in, 5 smug half-smile smirking one eyebrow up, 6 looking skeptical with eyebrows raised high and lips pressed together.
BOTTOM ROW: 7 shy blushing red cheeks smiling and looking down, 8 whistling with puckered small O lips and looking up, 9 blowing hard with puckered lips, cheeks puffed and eyes shut. No other changes.
```

### Hair, wind and sneeze

```text
Identity-preserving edit of the uploaded image for an interactive portfolio. Make a professional ANIMATION SPRITE SHEET asset, in portrait 3:4 format. Exactly THREE perfectly even columns by THREE equal rows = NINE separate identical-sized floating heads of this exact same young adult man with dark, wavy hair in an invisible 3x3 grid. Pure pitch black background #000000, NO dividers, captions, borders, text, markings, labels, sparkles, clothing, or decorations. KEEP THE ORIGINAL FACE and high quality detailed 3D photorealistic rendering, complexion, moustache, hair, jaw, hair highlights, smile, head tilt (eye on the viewer's left slightly lower), lighting direction, focal length and precise scale. Each head fully visible and centered within its own grid cell from top of hair to the short rounded bottom of the neck exactly as reference, every single head floats with its own all-around margin, black space above and below. Keep camera locked: silhouettes, positions and rotation of ALL heads must stay IDENTICAL for animation. Each cell should be filled 91% high with the head. High resolution, crisp skin detail. Change ONLY the features specified below in each grid cell. TOP ROW, same smile and gaze and same head, change ONLY hair on top of head in these 3 cells: 1 vivid candy pink dyed hair. 2 electric blue dyed hair. 3 bright golden blonde hair. Keep eyebrows and moustache dark.
MIDDLE ROW original dark hair: 4 strong wind blows hair sideways, eyes wide, 5 motion sick with a slightly greenish face and sealed lips, 6 peaceful asleep closed eyes mouth slightly open with a small translucent blue cartoon snore bubble on one nostril.
BOTTOM ROW original dark hair: 7 about to sneeze, eyes squinting mouth slightly open, 8 sneezing hard eyes scrunched tightly shut mouth wide open, 9 peaceful toothy smile, original image.
```

### Yawn and gum bubble

```text
Identity-preserving edit of the uploaded image for an interactive portfolio. Make a professional ANIMATION SPRITE SHEET asset, in portrait 3:4 format. Exactly THREE perfectly even columns by THREE equal rows = NINE separate identical-sized floating heads of this exact same young adult man with dark, wavy hair in an invisible 3x3 grid. Pure pitch black background #000000, NO dividers, captions, borders, text, markings, labels, sparkles, clothing, or decorations. KEEP THE ORIGINAL FACE and high quality detailed 3D photorealistic rendering, complexion, moustache, hair, jaw, hair highlights, smile, head tilt (eye on the viewer's left slightly lower), lighting direction, focal length and precise scale. Each head fully visible and centered within its own grid cell from top of hair to the short rounded bottom of the neck exactly as reference, every single head floats with its own all-around margin, black space above and below. Keep camera locked: silhouettes, positions and rotation of ALL heads must stay IDENTICAL for animation. Each cell should be filled 91% high with the head. High resolution, crisp skin detail. Change ONLY the features specified below in each grid cell. A stop motion animation. Top row, from left to right: (1) sleepy half-shut eyes mouth just starting to open for a yawn, (2) mid yawn, eyes almost shut with open mouth, (3) huge yawn with fully wide open mouth, fully closed eyes. 
Middle row: (4) end of the yawn, fully closed eyes sighing sleepy expression, (5) chewing pink bubble gum pursed lips with tiny shiny pink bubble in center of lips, (6) blowing small round glossy pink bubble the size of a lime from his mouth.
Bottom row: (7) large round glossy translucent pink bubblegum bubble covering his lower face, (8) pink bubblegum after it popped, thin pink gum splattered and stretched all over his mouth and cheeks, surprised eyes, (9) happy open-mouth grin.
No other changes. Pink bubbles only in cells 5 through 8.
```
