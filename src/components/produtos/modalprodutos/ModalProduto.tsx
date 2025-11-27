import Popup from 'reactjs-popup';

import 'reactjs-popup/dist/index.css';
import FormProduto from '../formproduto/FormProduto';

function ModalProduto() {
    return (
        <>
            <Popup
                trigger={
                    <button 
                        className='border rounded border-rose-400 text-white px-4 py-2 bg-rose-400 hover:bg-rose-500 cursor-pointer'>
                        Novo Produto
                    </button>
                }
                modal
                contentStyle={{
                    borderRadius: '1rem',
                    paddingBottom: '2rem',
                    backgroundColor: '#f1f5f9',
                    maxHeight: '90vh'
                }}
            >
                <FormProduto />
            </Popup>
        </>
    );
}

export default ModalProduto;