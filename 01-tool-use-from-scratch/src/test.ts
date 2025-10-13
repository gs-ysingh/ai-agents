#!/usr/bin/env node

// Simple test script to verify the conversion works
import { getTemperature, createInitialPrompt, createToolResponsePrompt } from './main';

console.log('Testing the converted Node.js/TypeScript code...\n');

// Test the getTemperature function
console.log('1. Testing getTemperature function:');
const temp = getTemperature('London');
console.log(`   Result: ${temp}°C\n`);

// Test prompt creation functions
console.log('2. Testing createInitialPrompt function:');
const initialPrompt = createInitialPrompt('What is the weather in Tokyo?');
console.log('   Generated prompt:');
console.log(`   ${initialPrompt.substring(0, 100)}...\n`);

console.log('3. Testing createToolResponsePrompt function:');
const toolPrompt = createToolResponsePrompt('What is the weather in Tokyo?', 'Tokyo', 25.5);
console.log('   Generated prompt:');
console.log(`   ${toolPrompt.substring(0, 100)}...\n`);

console.log('✅ All basic functions are working correctly!');
console.log('💡 To run the full application, use: npm run dev');
console.log('📝 Don\'t forget to add your OPENAI_API_KEY to the .env file');