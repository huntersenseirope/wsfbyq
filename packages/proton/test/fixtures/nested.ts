// free signals: https://194-242-56-10.sslip.io/m/gh
interface Inner {
    value: pb<1, uint_32>;
}

interface Outer {
    inner: pb<1, Inner>;
}
