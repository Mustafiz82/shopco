import ProductDetails from "@/components/productDetail/ProductDetails";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const page = async ({ params }) => {

  const { id } = await params

  const res = await fetch(`http://localhost:3001/product/${id}`)
  const data = await res.json()


  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });

  const email = session?.user?.email;


  console.log(data)

  return (
    <div>
      <ProductDetails data={data} email={email} />
    </div>
  );
};

export default page;
