// A unit title is a topic and then the grammar the unit teaches, written
// "الموضوع: القاعدة". Left as one string the tag breaks wherever it lands, and
// at 360 px the last piece of it - "و if" - ends up alone on its own line,
// which is the first thing a person sees. The tag is given its own inline
// block, so when it does not fit beside the topic it drops to the next line as
// a whole and is set a little smaller than the topic rather than shrinking the
// topic itself.
export function TitleText({ text }: { text: string }) {
    const s = String(text || '');
    const i = s.indexOf(': ');
    if (i < 0) return <>{s}</>;
    return (
        <>
            {s.slice(0, i + 2)}
            <span className="fm-ttl-t">{s.slice(i + 2)}</span>
        </>
    );
}
