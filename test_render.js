const sharp = require('sharp');
const fs = require('fs');

async function test() {
  console.log('Testing sharp composite...');
  const base = sharp({
    create: { width: 1536, height: 1024, channels: 4, background: { r: 0, g: 107, b: 67, alpha: 1 } }
  });
  
  const frameBuf = fs.readFileSync('assets/team_creative_id_card.png');
  const overlayBuf = fs.readFileSync('assets/team_creative_id_card_overlay.png');
  
  const res = await base.composite([
    { input: frameBuf },
    { input: overlayBuf }
  ]).png().toBuffer();
  
  fs.writeFileSync('assets/test_composite_out.png', res);
  console.log('Successfully written assets/test_composite_out.png (length: ' + res.length + ')');
}
test();
