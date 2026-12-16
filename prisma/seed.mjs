import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const prisma = new PrismaClient();
const here = dirname(fileURLToPath(import.meta.url));
const catalog = JSON.parse(
  readFileSync(join(here, "..", "src", "data", "catalog.json"), "utf8")
);

async function main() {
  // Products + plans
  let sort = 0;
  for (const p of catalog.products) {
    sort += 1;
    const badge =
      p.badge === "ONLINE_BLUE" ? "ONLINE_BLUE" : p.badge || null;
    const product = await prisma.product.create({
      data: {
        name: p.name,
        category: p.category,
        image: p.image,
        badge,
        sort,
        supportsReset: p.name === "ANGRY MOD",
      },
    });
    let ps = 0;
    for (const [label, price, available] of p.plans) {
      ps += 1;
      await prisma.plan.create({
        data: { productId: product.id, label, price, available, sort: ps },
      });
    }
  }

  // Tutorials
  let ts = 0;
  for (const t of catalog.tutorials) {
    ts += 1;
    await prisma.tutorial.create({
      data: {
        name: t.name,
        description: t.description,
        image: t.image,
        videoUrl: t.videoUrl || "",
        downloads: JSON.stringify(t.downloads || []),
        sort: ts,
      },
    });
  }

  // Top buyers (display data, editable in admin)
  let bs = 0;
  for (const b of catalog.topBuyers) {
    bs += 1;
    await prisma.topBuyer.create({
      data: { name: b.name, orders: b.orders, spent: b.spent, sort: bs },
    });
  }

  // Site settings (admin-editable)
  const settings = {
    site_name: "SK MODZ OFC",
    site_title: "SK MODZ OFC | Premium Key Reseller",
    banner_image: catalog.banner.image,
    banner_link: catalog.banner.link,
    binance_id: "",
    skypay_enabled: "false",
    psp_enabled: "false",
  };
  for (const [key, value] of Object.entries(settings)) {
    await prisma.setting.create({ data: { key, value } });
  }

  // Admin user
  const adminEmail = process.env.ADMIN_EMAIL || "admin@pncpanel.local";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin12345";
  await prisma.user.create({
    data: {
      name: "Admin",
      email: adminEmail,
      passwordHash: await bcrypt.hash(adminPassword, 10),
      role: "ADMIN",
    },
  });

  console.log("Seed complete: products, plans, tutorials, settings, admin.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
