import { useState } from 'react';
import { ethers } from 'ethers';
import './App.css';

function App() {
  const [wallet, setWallet] = useState("");
  const [productId, setProductId] = useState("");
  const [loc, setLoc] = useState("");
  const [stat, setStat] = useState("");
  const [history, setHistory] = useState([]);

  // --- ĐIỀN THÔNG TIN CỦA BẠN VÀO ĐÂY ---
  const contractAddress = "DÁN_ĐỊA_CHỈ_CONTRACT_VỪA_COPY_Ở_REMIX_VÀO_ĐÂY";
  const abi = [ /* DÁN ĐOẠN ABI COPY Ở TAB COMPILE VÀO ĐÂY */ ];

  const connectWallet = async () => {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setWallet(accounts[0]);
    }
  };

  const addProductData = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(contractAddress, abi, signer);
    const tx = await contract.addStep(productId, loc, stat);
    await tx.wait();
    alert("Ghi dữ liệu lên Blockchain thành công!");
  };

  const fetchHistory = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = new ethers.Contract(contractAddress, abi, provider);
    const data = await contract.getHistory(productId);
    setHistory(data);
  };

  return (
    <div className="container">
      <header>
        <h1>BLOCKCHAIN TRACEABILITY</h1>
        <button onClick={connectWallet} className="connect-btn">
          {wallet ? `Connected: ${wallet.substring(0, 6)}...` : "Connect Wallet"}
        </button>
      </header>

      <main className="content">
        {/* Phần Nhập Dữ Liệu (Giống khu vực Quyên góp) */}
        <section className="input-card">
          <h2>Cập Nhật Hành Trình</h2>
          <input type="text" placeholder="Mã Sản Phẩm (ID)" onChange={(e) => setProductId(e.target.value)} />
          <input type="text" placeholder="Vị Trí (VD: Kho A)" onChange={(e) => setLoc(e.target.value)} />
          <input type="text" placeholder="Trạng Thái (VD: Đóng gói)" onChange={(e) => setStat(e.target.value)} />
          <button onClick={addProductData} className="main-btn">Ghi Dữ Liệu On-chain</button>
          <button onClick={fetchHistory} className="secondary-btn">Kiểm Tra Lịch Sử</button>
        </section>

        {/* Phần Hiển Thị Lịch Sử (Giống danh sách bên phải mẫu) */}
        <section className="history-card">
          <h2>Lịch Sử Truy Xuất</h2>
          <div className="list">
            {history.length === 0 && <p>Chưa có dữ liệu truy xuất.</p>}
            {history.map((step, index) => (
              <div key={index} className="item">
                <p><strong>📍 Vị trí:</strong> {step.location}</p>
                <p><strong>🛠 Trạng thái:</strong> {step.status}</p>
                <p><small>⏰ {new Date(Number(step.timestamp) * 1000).toLocaleString()}</small></p>
                <hr />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
export default App;