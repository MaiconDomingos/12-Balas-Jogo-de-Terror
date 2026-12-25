export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ erro: "Metodo nao permitido" });
  }

  try {
    const resposta = await fetch("https://api.mercadopago.com/v1/payments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.MP_ACCESS_TOKEN}`,
        "X-Idempotency-Key": crypto.randomUUID()
      },
      body: JSON.stringify({
        transaction_amount: 4.00,
        description: "12 Balas - Jogo de Terror",
        payment_method_id: "pix",
        payer: {
          email: "jogador@12balas.com.br"
        }
      })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      return res.status(400).json({ erro: dados });
    }

    const pix = dados.point_of_interaction.transaction_data;

    return res.status(200).json({
      id: dados.id,
      status: dados.status,
      qr_code: pix.qr_code,
      qr_code_base64: pix.qr_code_base64,
      ticket_url: pix.ticket_url
    });
  } catch (erro) {
    return res.status(500).json({ erro: "Erro ao criar Pix" });
  }
}
