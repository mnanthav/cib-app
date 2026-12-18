public class Main {
    public static void main(String[] args) {
        int a = -7;
        int b = 3;

        int quotient = Math.floorDiv(a, b);
        int remainder = a - quotient * b;

        System.out.println(quotient);
        System.out.println(remainder);
    }
}