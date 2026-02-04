export async function GET(req : Request) {
    return Response.json({ 
        counter: 42 
    });
}