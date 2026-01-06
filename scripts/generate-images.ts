import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

const outputDir = './public/images';

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function generateImage(prompt, filename, size = '1344x768') {
  console.log(`Generating ${filename}...`);

  try {
    const zai = await ZAI.create();

    const response = await zai.images.generations.create({
      prompt: prompt,
      size: size
    });

    if (!response.data || !response.data[0] || !response.data[0].base64) {
      throw new Error('Invalid response from image generation API');
    }

    const imageBase64 = response.data[0].base64;
    const buffer = Buffer.from(imageBase64, 'base64');
    const outputPath = path.join(outputDir, filename);

    fs.writeFileSync(outputPath, buffer);
    console.log(`✓ Generated: ${filename} (${buffer.length} bytes)`);

    return outputPath;
  } catch (error) {
    console.error(`✗ Failed to generate ${filename}:`, error.message);
    return null;
  }
}

async function generateAllImages() {
  console.log('Starting image generation...\n');

  const images = [
    {
      filename: 'hero-futsal.png',
      prompt: 'Professional indoor futsal court with bright green synthetic turf, bright LED lighting, modern facility, action shot of players, energetic atmosphere, wide angle, high quality, detailed',
      size: '1440x720'
    },
    {
      filename: 'hero-badminton.png',
      prompt: 'Professional badminton court with blue synthetic flooring, bright LED lighting, shuttlecock mid-air, player serving, modern indoor arena, dynamic action shot, high quality, detailed',
      size: '1440x720'
    },
    {
      filename: 'futsal-vinyl.png',
      prompt: 'Close-up of professional futsal synthetic turf field, bright green with white line markings, textured surface, high quality, detailed',
      size: '1024x1024'
    },
    {
      filename: 'badminton-court.png',
      prompt: 'Professional badminton court with blue synthetic flooring, white boundary lines, net in center, bright lighting, modern indoor facility, high quality',
      size: '1024x1024'
    },
    {
      filename: 'futsal-action.png',
      prompt: 'Dynamic action shot of futsal players, goalkeeper diving for ball, defensive line, competitive match, indoor arena with bright lights, energetic atmosphere, professional photography',
      size: '1344x768'
    },
    {
      filename: 'badminton-smash.png',
      prompt: 'Badminton player in mid-air smashing shuttlecock, powerful athletic pose, professional technique, indoor court, dramatic lighting, action photography, high quality',
      size: '1344x768'
    },
    {
      filename: 'futsal-team.png',
      prompt: 'Group of futsal teammates celebrating after scoring goal, high five, happy and energetic, modern sports facility, team spirit, positive atmosphere',
      size: '1344x768'
    },
    {
      filename: 'futsal-night.png',
      prompt: 'Night view of indoor futsal arena, bright LED lights creating dramatic effect, players on court, urban sports facility, modern architecture, professional lighting design',
      size: '1344x768'
    },
    {
      filename: 'badminton-racket.png',
      prompt: 'Close-up of professional badminton racket with shuttlecock, modern design, professional equipment, studio lighting, product photography, high quality',
      size: '1024x1024'
    },
    {
      filename: 'futsal-ball.png',
      prompt: 'Professional futsal ball close-up, synthetic material with pentagon pattern, bright indoor lighting, product photography, high quality, detailed',
      size: '1024x1024'
    }
  ];

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < images.length; i++) {
    const image = images[i];
    const result = await generateImage(image.prompt, image.filename, image.size);

    if (result) {
      successCount++;
    } else {
      failCount++;
    }

    // Add small delay between requests
    if (i < images.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  console.log('\n=== Generation Complete ===');
  console.log(`Success: ${successCount}/${images.length}`);
  console.log(`Failed: ${failCount}/${images.length}`);
  console.log(`Images saved to: ${outputDir}`);
}

// Run the generation
generateAllImages().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
