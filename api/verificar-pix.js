export default async function handler(req, res) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ erro: "Falta o id" });
  }

  try {
    const resposta = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, {
      headers: {
        "Authorization": `Bearer ${process.env.MP_ACCESS_TOKEN}`
      }
    });

    const dados = await resposta.json();

    return res.status(200).json({
      id: dados.id,
      status: dados.status
    });
  } catch (erro) {
    return res.status(500).json({ erro: "Erro ao verificar Pix" });
  }
}
