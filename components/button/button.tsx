// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Button = ({ children, props }: any) => {
  return <button {...props}>{children}</button>;
};
export default Button;
