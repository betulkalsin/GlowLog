const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function initDB() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS posts (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        summary TEXT,
        content TEXT NOT NULL,
        image_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS portfolio_items (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255),
        description TEXT,
        image_url VARCHAR(500),
        tags VARCHAR(255),
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS contacts (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255),
        email VARCHAR(255),
        message TEXT,
        submitted_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // Seed data only if posts table is empty
    const { rows } = await client.query("SELECT COUNT(*) FROM posts");
    if (parseInt(rows[0].count) === 0) {
      await client.query(`
        INSERT INTO posts (title, category, summary, content, image_url) VALUES
        (
          'My 10-Step Korean Skincare Routine',
          'Skincare',
          'Discover the secrets behind the famous K-beauty routine that transformed my skin in just 30 days.',
          'The Korean skincare routine has taken the beauty world by storm, and for good reason. After struggling with dull, dehydrated skin for years, I decided to fully commit to the 10-step routine. Here is my complete breakdown:\n\n**Step 1: Oil Cleanser** — I start with the Banila Co Clean It Zero. This sherbet-textured balm melts away even waterproof mascara.\n\n**Step 2: Water-Based Cleanser** — The COSRX Low pH Good Morning Gel Cleanser keeps my skin balanced without stripping it.\n\n**Step 3: Exfoliant** — Twice a week, I use the COSRX BHA Blackhead Power Liquid. It has dramatically reduced my pore size.\n\n**Step 4: Toner** — Klairs Supple Preparation Toner is a hydrating dream. I use the 7-skin method on dry days.\n\n**Step 5: Essence** — The Missha First Treatment Essence gives my skin that coveted chok-chok glow.\n\n**Step 6: Serum** — I rotate between vitamin C in the morning and retinol at night.\n\n**Step 7: Sheet Mask** — 2-3 times a week, I indulge in a sheet mask session. Mediheal is my go-to brand.\n\n**Step 8: Eye Cream** — Innisfree Green Tea Seed Eye Cream keeps fine lines at bay.\n\n**Step 9: Moisturizer** — Laneige Water Sleeping Mask at night, Belif Moisturizing Bomb during the day.\n\n**Step 10: SPF** — Non-negotiable! I use Biore UV Aqua Rich Watery Essence every single morning.\n\nAfter 30 days, my skin went from dull and flaky to radiant and bouncy. The key is consistency!',
          'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800'
        ),
        (
          'Summer Glow Makeup Tutorial',
          'Makeup',
          'Achieve that sun-kissed, dewy look with these simple makeup steps perfect for hot summer days.',
          'Summer is all about that effortless, glowing look. Here is how I achieve my signature summer glow:\n\n**Base:** Skip the heavy foundation. Instead, mix your favorite moisturizer with a liquid highlighter and a drop of skin tint. I love the Glossier Skin Tint for this.\n\n**Concealer:** Only where you need it — under eyes and any blemishes. The Maybelline Instant Age Rewind is budget-friendly and amazing.\n\n**Bronzer:** Use a cream bronzer for the most natural effect. Apply in a 3-shape on each side of your face. The Fenty Beauty Sun Stalkr is chef''s kiss.\n\n**Blush:** Cream blush on the apples of your cheeks. I adore the Rare Beauty Soft Pinch Liquid Blush in Joy.\n\n**Highlight:** A little goes a long way. Dab some on your cheekbones, nose bridge, and cupid''s bow.\n\n**Eyes:** Keep it simple — one wash of shimmer shadow across the lid. Add mascara and you are done.\n\n**Lips:** A tinted lip oil or sheer gloss. The Dior Lip Oil is worth the splurge.\n\n**Setting:** Forget powder. Use a dewy setting spray like the MAC Fix+ to lock everything in while keeping the glow alive.\n\nPro tip: Apply your SPF 15 minutes before makeup for the best base!',
          'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800'
        ),
        (
          'Honest Review: Charlotte Tilbury Flawless Filter',
          'Product Review',
          'Is the viral Charlotte Tilbury Hollywood Flawless Filter worth the hype? My honest take after 3 months of daily use.',
          'The Charlotte Tilbury Hollywood Flawless Filter has been all over social media. After 3 months of daily use, here is my completely honest review.\n\n**What it claims:** A light-diffusing, complexion-boosting primer that gives your skin a Hollywood-worthy glow.\n\n**Packaging:** Gorgeous glass bottle with a pump. Feels luxurious and looks beautiful on your vanity. However, it is heavy and not travel-friendly.\n\n**Shade Range:** I use shade 3 (Medium). The range has improved but could still be more inclusive for deeper skin tones.\n\n**Application:** I apply it in three ways:\n1. As a primer under foundation — gives an incredible lit-from-within glow\n2. Mixed with foundation for a dewier finish\n3. Alone on no-makeup days as a skin enhancer\n\n**Performance:** This is where it truly shines (literally). It blurs pores, smooths texture, and gives the most natural-looking radiance I have ever achieved. It photographs beautifully too.\n\n**Longevity:** Lasts about 6-7 hours before I need a touch-up. On oily skin, you might find it breaks down faster.\n\n**Price:** At $49 for 30ml, it is definitely a splurge. But a little goes a long way — my bottle has lasted 3 months of daily use.\n\n**Final Verdict:** 8.5/10. Yes, it lives up to the hype. If you love a glowy, natural finish, this is a must-have. The only downsides are the price and limited shade range.\n\n**Would I repurchase?** Absolutely.',
          'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800'
        ),
        (
          'Niacinamide: The Skincare Ingredient You Need',
          'Skincare',
          'Why niacinamide became my holy grail ingredient and how to incorporate it into your routine.',
          'If I could only use one active ingredient for the rest of my life, it would be niacinamide. This vitamin B3 derivative is truly a skincare superhero.\n\n**What is Niacinamide?**\nNiacinamide (vitamin B3) is a water-soluble vitamin that works with the natural substances in your skin to visibly improve enlarged pores, uneven skin tone, fine lines, and dullness.\n\n**Benefits I have personally experienced:**\n- Pore size reduced noticeably within 2 weeks\n- Oil production balanced (I went from blotting 3x a day to once)\n- Dark spots from old acne scars faded significantly\n- Skin barrier feels stronger and less reactive\n- Overall brighter, more even complexion\n\n**Best Niacinamide Products I have Tried:**\n\n1. **The Ordinary Niacinamide 10% + Zinc 1%** — The classic. Affordable and effective. Can pill under some moisturizers though.\n\n2. **Paula''s Choice 20% Niacinamide Treatment** — More potent and elegant formula. Great for stubborn concerns.\n\n3. **Good Molecules Niacinamide Serum** — My current favorite. Lightweight, layers beautifully, no pilling.\n\n**How to Use:**\nApply after your toner/essence, before heavier serums and moisturizer. It plays well with almost every ingredient except vitamin C at the same time (can cause flushing).\n\n**Who Should Use It:**\nHonestly? Everyone. It is one of the gentlest actives and suitable for all skin types, including sensitive skin.',
          'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800'
        ),
        (
          'Drugstore Makeup That Beats High-End',
          'Makeup',
          'You do not need to break the bank for amazing makeup. These drugstore finds rival luxury brands.',
          'I have spent thousands on high-end makeup over the years, and I am here to tell you: some drugstore products are just as good, if not better. Here are my top picks:\n\n**Foundation: L''Oreal True Match (vs. Giorgio Armani Luminous Silk)**\nSimilar luminous finish, great shade range, and 1/5 of the price. The True Match has been my daily driver for months.\n\n**Concealer: NYX HD Photogenic (vs. NARS Radiant Creamy)**\nCreamy, buildable, and does not crease. At $6, it is a no-brainer. Keep the NARS money for something else.\n\n**Mascara: Maybelline Lash Sensational (vs. Too Faced Better Than Sex)**\nI actually PREFER the Maybelline. Less clumpy, better wand design, and it does not flake.\n\n**Blush: Milani Baked Blush in Luminoso (vs. NARS Orgasm)**\nThis is the OG dupe. Beautiful peachy-pink with golden shimmer. Some say it is even better than NARS.\n\n**Bronzer: Physician''s Formula Butter Bronzer (vs. Too Faced Chocolate Soleil)**\nSmells like vacation, blends like a dream. The shade Light Bronzer is perfect for fair-medium skin.\n\n**Setting Spray: NYX Matte Finish (vs. Urban Decay All Nighter)**\nLocks everything in place without the premium price tag. I notice zero difference in performance.\n\n**Lip Liner: Essence Lip Liner in Satin Mauve (vs. Charlotte Tilbury Pillow Talk)**\nThe perfect nude-pink shade at $2. Charlotte who?\n\nThe bottom line: Expensive does not always mean better. Start with drugstore, and only splurge on categories where you genuinely notice a difference.',
          'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800'
        ),
        (
          'Retinol 101: A Beginner Guide',
          'Product Review',
          'Everything you need to know before starting retinol — the gold standard anti-aging ingredient.',
          'Retinol is the most proven anti-aging ingredient on the market, but starting it can be intimidating. Here is your complete beginner guide.\n\n**What is Retinol?**\nRetinol is a form of vitamin A that accelerates cell turnover, boosts collagen production, and fades hyperpigmentation. It is the gold standard in anti-aging skincare.\n\n**Benefits:**\n- Reduces fine lines and wrinkles\n- Fades dark spots and acne scars\n- Improves skin texture and tone\n- Unclogs pores (great for acne-prone skin)\n- Boosts collagen for firmer skin\n\n**How to Start:**\n\n**Week 1-2:** Apply a pea-sized amount of a low-concentration retinol (0.25%) once a week, at night.\n\n**Week 3-4:** Increase to twice a week if your skin tolerates it.\n\n**Month 2:** Move to every other night.\n\n**Month 3+:** You can use it nightly if your skin is happy.\n\n**The Purge:**\nYes, it is real. Around weeks 2-6, you might experience breakouts, peeling, and dryness. This is your skin adjusting. Push through — it gets better.\n\n**Products I Recommend:**\n\n- **Beginners:** The Ordinary Retinol 0.2% in Squalane ($7)\n- **Intermediate:** Paula''s Choice Clinical 1% Retinol Treatment ($58)\n- **Advanced:** Prescription tretinoin (consult your dermatologist)\n\n**Golden Rules:**\n1. ALWAYS wear SPF the next morning\n2. Never mix with AHA/BHA on the same night\n3. Apply to completely dry skin (wait 20 min after washing)\n4. Buffer with moisturizer if you experience irritation\n5. Be patient — real results take 3-6 months\n\nRetinol changed my skin more than any other product. Start slow, be consistent, and your future self will thank you.',
          'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800'
        );

        INSERT INTO portfolio_items (title, description, image_url, tags) VALUES
        (
          'Bridal Glam Transformation',
          'A complete bridal makeup look featuring soft glam eyes, flawless skin, and long-lasting formula perfect for a summer wedding.',
          'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800',
          'Bridal,Glam,Makeup'
        ),
        (
          'Editorial Neon Eyes',
          'Bold, colorful editorial look with neon eyeshadow and graphic liner. Created for a fashion magazine test shoot.',
          'https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800',
          'Editorial,Creative,Bold'
        ),
        (
          'Glass Skin Routine Results',
          'Before and after results of my 60-day glass skin routine. Featuring hydrating layers and barrier repair.',
          'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800',
          'Skincare,Results,Glass Skin'
        ),
        (
          'Natural No-Makeup Look',
          'The art of looking like you are not wearing makeup while absolutely wearing makeup. My everyday minimal routine.',
          'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=800',
          'Natural,Minimal,Everyday'
        );
      `);
      console.log("Database seeded with sample data");
    }

    console.log("Database initialized successfully");
  } finally {
    client.release();
  }
}

module.exports = { pool, initDB };
