import React, { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';

const TemplatesPage = () => {
  const [templates, setTemplates] = useState([]);

  useEffect(() => {
    const fetchTemplates = async () => {
      const mockTemplates = [
        { id: 1, name: 'Consulting Proposal', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDy4VlQvyNpIg4ClouUso9SxlblQ8KS4tVnmbSQRVUuMFm30Fc6JELMIlVo_rfCngyZEpyNIF0Dvr_uGJqkXAaG5bAjL7Lci6Lum6Ro1KMwCkRLaQxLdXfRBYoLnOcrBM0B29PbqiSsZiTNTTYsRbWJ4cAXRJZXzXN-B_MsBA3czz_Uk5M53BWWMMqcqKbptCAQkEa3CpfePcb7aIrNVBd0QP7agjHbrEp0gX1tGyvuAqqph7OOj2NltGhnzjCHJc6CAMjQAvhuGzPW' },
        { id: 2, name: 'Marketing Strategy Proposal', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAi-TN0x9o47iolAgbSe2OHnC8vGzB0w3ucJqpRB6bM82w9exL_CIMKhpQP9iK2O1p7x8MM2I_yyhdKoRJjg-cuQwC1FevO6ofIMKzsWFmVCM6E_rZV32yMkRho4RLDLZ_jhWmtFUKEW6SM32xiyg3bjD729RWq3HLoWyc3SN66IU_9MtZY0u7WnAVWfcbsz_6yqAgiy43pd5KKk94RQm9dTaeAJ2HKokQ3H3VvPSFL2ouHNCqEV4Yv2qrMZ64ya9Yztzmoh0RfY_Oc' },
      ];
      setTemplates(mockTemplates);
    };

    fetchTemplates();
  }, []);

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="px-40 flex flex-1 justify-center py-5">
        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
          <div className="flex flex-wrap justify-between gap-3 p-4">
            <div className="flex min-w-72 flex-col gap-3">
              <p className="text-[#111318] tracking-light text-[32px] font-bold leading-tight">Templates</p>
              <p className="text-[#616f89] text-sm font-normal leading-normal">Choose a template to get started or create your own</p>
            </div>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
            {templates.map(template => (
              <div key={template.id} className="flex flex-col gap-3 pb-3">
                <div
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
                  style={{ backgroundImage: `url("${template.imageUrl}")` }}
                ></div>
                <p className="text-[#111318] text-base font-medium leading-normal">{template.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatesPage;
