import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("MyTokenDeploy", (m) => {
  const owner = m.getAccount(0);

  const myTokenC = m.contract("MyToken", ["MyToken", "MT", 18, 100]);
  const tinyBankC = m.contract("TinyBank", [
    myTokenC,
    [owner, "0x319df62AB15FF2FB65bd93b85d347DC314C10DE5", "0xac4e4acf3dcBBDe2eCb10530F6C96686B16a3CCa"],
  ]);

  m.call(myTokenC, "setManager", [tinyBankC]);

  return { myTokenC, tinyBankC };
});