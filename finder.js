const fetch = require('node-fetch');

class WebhookPenetrationTester {
    constructor(webhookURL) {
        this.webhookURL = webhookURL;
        this.testCount = 0;
        this.maxTests = 50; // Increased for proper rate limit testing
        this.headers = {
            "Content-Type": "application/json"
        };
    }

    getTestData() {
        return {
            "content": "**AUTHORIZED PENETRATION TEST** @everyone @here\n\nThis is a security assessment of webhook rate limits and functionality",
            "embeds": [
                {
                    "title": "Nameless Pet Notifier - SECURITY TEST",
                    "description": "Authorized penetration test in progress",
                    "color": 16711680,
                    "footer": {
                        "text": "AUTHORIZED SECURITY TEST - DO NOT TAKE ACTION"
                    },
                    "fields": [
                        {
                            "name": "🪙 Name:",
                            "value": "Los Mobilis , Chillin Chili , La Grande Combinasion , Chillin Chili , Los Nooo My Hotspotsitos , Los Nooo My Hotspotsitos , 67 , La Grande Combinasion , Tacorita Bicicleta , 67 , Los 67 , Mieteteira Bicicleteira , Mieteteira Bicicleteira , Mieteteira Bicicleteira , La Extinct Grande , Horegini Boom",
                            "inline": true
                        },
                        {
                            "name": "📈 Generation:",
                            "value": "$220M/s, $250M/s, $92.5M/s, $325M/s, $38.5M/s, $35.7M/s, $45M/s, $100M/s, $49.5M/s, $61.8M/s, $157.5M/s, $429M/s, $260M/s, $130M/s, $23.5M/s, $16.5M/s",
                            "inline": true
                        },
                        {
                            "name": "👥 Players:",
                            "value": "7/8",
                            "inline": true
                        },
                        {
                            "name": "🔗 Server Link:",
                            "value": "[Join Server](https://www.roblox.com/share?code=ea1bde7e8e9eb942be08678561316d54&type=Server)",
                            "inline": false
                        },
                        {
                            "name": "📱 Job-ID (Mobile):",
                            "value": "ec3e4a79-8150-4416-b449-9b12b641a763",
                            "inline": false
                        },
                        {
                            "name": "💻 Job-ID (PC):",
                            "value": "```link```",
                            "inline": false
                        },
                        {
                            "name": "📲 Join:",
                            "value": "`game:GetService(\"TeleportService\"):TeleportToPlaceInstance(109983668079237,\"ec3e4a79-8150-4416-b449-9b12b641a763\",game.Players.LocalPlayer)`",
                            "inline": false
                        },
                        {
                            "name": "🔒 TEST INFO:",
                            "value": "**AUTHORIZED PENETRATION TEST** - Testing rate limits and webhook resilience",
                            "inline": false
                        }
                    ]
                }
            ]
        };
    }

    async sendTestMessage() {
        if (this.testCount >= this.maxTests) {
            console.log('✅ PEN TEST COMPLETE: Reached maximum test count');
            return { success: false, reason: 'max_tests' };
        }

        try {
            const response = await fetch(this.webhookURL, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify(this.getTestData())
            });

            this.testCount++;
            
            if (response.ok) {
                console.log(`✅ Test ${this.testCount}: Message delivered successfully`);
                return { success: true, status: response.status };
            } else if (response.status === 429) {
                const data = await response.json();
                const retryAfter = data.retry_after || 1000;
                console.log(`⚠️ RATE LIMIT HIT (Test ${this.testCount}): Retry after ${retryAfter}ms`);
                await this.delay(retryAfter);
                return { success: true, status: 429, retryAfter };
            } else {
                const errorText = await response.text();
                console.log(`❌ Test ${this.testCount}: HTTP ${response.status} - ${errorText}`);
                return { success: false, status: response.status, error: errorText };
            }
        } catch (error) {
            console.log(`❌ Test ${this.testCount}: Network Error - ${error.message}`);
            return { success: false, error: error.message };
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async runPenetrationTest() {
        console.log('🔐 STARTING AUTHORIZED PENETRATION TEST');
        console.log('🎯 Target Webhook:', this.webhookURL);
        console.log('📊 Max Tests:', this.maxTests);
        console.log('⏰ Interval: 1000ms + rate limit handling');
        console.log('----------------------------------------');
        
        const results = {
            successful: 0,
            rateLimited: 0,
            failed: 0,
            startTime: Date.now()
        };

        while (this.testCount < this.maxTests) {
            const result = await this.sendTestMessage();
            
            if (result.success) {
                if (result.status === 429) {
                    results.rateLimited++;
                } else {
                    results.successful++;
                }
            } else {
                results.failed++;
                // Continue testing even if some fail
            }

            // Base delay between attempts
            await this.delay(1000);
        }
        
        results.endTime = Date.now();
        results.duration = results.endTime - results.startTime;
        
        console.log('----------------------------------------');
        console.log('📈 PENETRATION TEST RESULTS:');
        console.log(`✅ Successful: ${results.successful}`);
        console.log(`⚠️ Rate Limited: ${results.rateLimited}`);
        console.log(`❌ Failed: ${results.failed}`);
        console.log(`⏱️ Duration: ${results.duration}ms`);
        console.log(`📨 Total Attempts: ${this.testCount}`);
        console.log('🔐 TEST COMPLETE - Include these findings in your security report');
        
        return results;
    }
}

// Usage with your specific webhook for authorized testing
const penTester = new WebhookPenetrationTester(
    "https://discordapp.com/api/webhooks/1431947953907437650/4tZsb_2Vid5lBn3r-BFwaKZaCnJIHLQD-LA96X-soqGv3RnZMlWnLqz9SXby3JayitV_"
);

// Execute the authorized penetration test
penTester.runPenetrationTest();
