import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("MyTokenDeploy", (m) => {
  const owner = m.getAccount(0);
  const manager2 = m.getParameter<string>("manager2");
  const manager3 = m.getParameter<string>("manager3");

  const myTokenC = m.contract("MyToken", ["MyToken", "MT", 18, 100]);
  const tinyBankC = m.contract("TinyBank", [myTokenC, [owner, manager2, manager3]]);

  m.call(myTokenC, "setManager", [tinyBankC]);

  return { myTokenC, tinyBankC };
});
