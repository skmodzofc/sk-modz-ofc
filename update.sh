#!/bin/bash
cd ~/sk-modz-ofc || exit
cp -rf /sdcard/Download/pncpanel-source/* ~/sk-modz-ofc/
npm install --legacy-peer-deps
npx prisma generate
npx prisma db push
NODE_OPTIONS="--max-old-space-size=2048" npm run build
pm2 restart sk-modz-ofc
echo "✅ সোর্স কোড থেকে SK MODZ OFC পুরোপুরি আপডেট ও রিস্টার্ট হয়েছে!"
