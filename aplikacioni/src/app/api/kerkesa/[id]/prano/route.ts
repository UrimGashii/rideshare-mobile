import { pranoKerkese } from "@/lib/kerkesat";

export async function POST(_request: Request, { params }: { params: { id: string } }) {
  try {
    const result = await pranoKerkese(params.id);
    if ("error" in result) {
      const status = result.error === "id_e pavlefshme" ? 400
        : result.error === "hyrja_nevojshme" ? 401
        : result.error === "ndaluar" ? 403
        : 409;
      const messages: Record<string, string> = {
        "id_e pavlefshme": "ID-ja e kërkesës nuk ka format të vlefshëm.",
        hyrja_nevojshme: "Duhet të hysh në llogari.",
        ndaluar: "Pranimi lejohet vetëm për shoferin pronar të udhëtimit.",
        nuk_mund_te_pranohet: "Kërkesa është pranuar më parë, udhëtimi nuk ka vende ose nuk ekziston."
      };
      const message = messages[result.error as keyof typeof messages] ?? "Pranimi nuk mund të kryhet.";
      return Response.json({ error: result.error, message }, { status });
    }
    return Response.json(result);
  } catch { return Response.json({ error: "Pranimi deshtoi." }, { status: 503 }); }
}
