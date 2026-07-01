export default {
	async fetch(request, env) {
		const corsHeaders = {
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Methods': 'POST, OPTIONS',
			'Access-Control-Allow-Headers': 'Content-Type',
		};

		if (request.method === 'OPTIONS') {
			return new Response(null, {
				headers: corsHeaders,
			});
		}

		try {
			const { text, language } = await request.json();

			const prompt = `You are a professional translator.

Translate the following text into ${language}.

Only return the translated text.

Text:
${text}`;

			const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
				method: 'POST',
				headers: {
					Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					model: 'openai/gpt-oss-120b',
					messages: [
						{
							role: 'user',
							content: prompt,
						},
					],
					temperature: 0.4,
					max_tokens: 200,
				}),
			});

			const data = await response.json();

			return new Response(
				JSON.stringify({
					success: response.ok,
					status: response.status,
					openrouterData: data,
					translation: data?.choices?.[0]?.message?.content ?? 'Translation unavailable',
				}),
				{
					headers: {
						'Content-Type': 'application/json',
						...corsHeaders,
					},
				},
			);
		} catch (error) {
			return new Response(
				JSON.stringify({
					error: error.message,
				}),
				{
					status: 500,
					headers: {
						'Content-Type': 'application/json',
						...corsHeaders,
					},
				},
			);
		}
	},
};
