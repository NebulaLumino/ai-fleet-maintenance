import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const { fleetSize, vehicleTypes, annualMileage, serviceRecords, budget } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: 'https://api.deepseek.com/v1',
    });

    const prompt = `You are an expert fleet maintenance analyst. Generate a comprehensive fleet maintenance schedule and service reminder based on the following fleet information:

**Fleet Information:**
- Fleet Size: ${fleetSize}
- Vehicle Types & Ages: ${vehicleTypes}
- Annual Mileage per Vehicle: ${annualMileage}
- Current Service Records Summary: ${serviceRecords}
- Maintenance Budget: ${budget}

Generate a detailed report with:

## 🔧 Fleet Preventive Maintenance Schedule
For each major vehicle category, provide a maintenance schedule organized by:
- Mileage-based intervals (every 5,000 / 10,000 / 15,000 / 30,000 miles)
- Time-based intervals (monthly / quarterly / semi-annual / annual)
- Include specific services: oil change, tire rotation, brake inspection, fluid checks, filter replacements, belt checks, etc.

## 📅 Service Reminder Calendar (Next 12 Months)
A month-by-month service calendar showing:
- Which vehicles need service in each month
- Type of service required
- Estimated labor hours
- Parts needed

## 💰 Annual Cost Estimate
Break down:
- Routine maintenance costs
- Unexpected repair contingency
- Parts inventory recommendations
- Total annual maintenance budget recommendation

## ⚠️ High-Priority Items
Any critical safety items or recalls to watch for based on typical fleet composition

## 🛠️ Maintenance Best Practices
Provide 5-7 fleet maintenance best practices to reduce downtime and extend vehicle life.

Format everything clearly with markdown tables and organized sections.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 3000,
    });

    return NextResponse.json({ report: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error('Generate error:', error);
    return NextResponse.json({ error: 'Failed to generate report' }, { status: 500 });
  }
}
